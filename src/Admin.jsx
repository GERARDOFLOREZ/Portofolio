import { useEffect, useRef, useState } from 'react'
import { defaultContent } from './content.js'
import { supabase, loadContent, saveContent, uploadFile } from './supabase.js'
import { STATUS, safeUrl } from './util.js'
import { translateFr } from './translate.js'

const TABS = [
  ['accueil', 'Accueil'],
  ['projets', 'Projets'],
  ['apropos', 'À propos'],
  ['competences', 'Compétences'],
  ['parcours', 'Parcours'],
  ['contact', 'Contact'],
]

const clone = (x) => JSON.parse(JSON.stringify(x))

function Field({ label, value, onChange, area, rows = 4, type = 'text' }) {
  return (
    <label className="fld">
      <span className="lbl">{label}</span>
      {area ? (
        <textarea className="in" rows={rows} value={value || ''} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className="in" type={type} value={value || ''} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  )
}


function FileField({ label, value, onChange, kind, folder, hint }) {
  const [state, setState] = useState({ busy: false, msg: '', err: false })
  const isImg = kind === 'image'
  const accept = isImg ? 'image/jpeg,image/png,image/webp' : 'application/pdf'
  const max = isImg ? 5 : 10
  async function pick(e) {
    const f = e.target.files && e.target.files[0]
    e.target.value = ''
    if (!f) return
    if (f.size > max * 1024 * 1024) return setState({ busy: false, msg: `Fichier trop lourd (maximum ${max} Mo).`, err: true })
    if (!accept.split(',').includes(f.type)) return setState({ busy: false, msg: isImg ? 'Choisissez une image JPG, PNG ou WebP.' : 'Choisissez un fichier PDF.', err: true })
    setState({ busy: true, msg: 'Envoi en cours…', err: false })
    try {
      const url = await uploadFile(f, folder)
      onChange(url)
      setState({ busy: false, msg: 'Envoyé. Cliquez sur « Enregistrer » en bas pour publier.', err: false })
    } catch (er) {
      setState({ busy: false, msg: 'Échec de l’envoi : ' + (er.message || 'erreur inconnue'), err: true })
    }
  }
  return (
    <div className="fld filefld">
      <span className="lbl">{label}</span>
      {isImg && value && <img className="thumb" src={value} alt="" style={{ maxWidth: 120, maxHeight: 150, borderRadius: 8, display: 'block', marginBottom: 8 }} />}
      {!isImg && value && <a href={value} target="_blank" rel="noopener noreferrer" className="btn small" style={{ marginBottom: 8, display: 'inline-block' }}>Voir le fichier actuel</a>}
      <div className="btns">
        <label className="btn small" style={{ cursor: 'pointer' }}>
          {state.busy ? 'Envoi…' : isImg ? 'Changer la photo' : 'Changer le CV (PDF)'}
          <input type="file" accept={accept} onChange={pick} disabled={state.busy} style={{ display: 'none' }} />
        </label>
      </div>
      {hint && <small className="fhint">{hint}</small>}
      {state.msg && <small className="fhint" style={{ color: state.err ? '#d33' : 'inherit' }}>{state.msg}</small>}
      <details style={{ marginTop: 6 }}>
        <summary className="fhint">Adresse du fichier (avancé)</summary>
        <input className="in" type="text" value={value || ''} onChange={(e) => onChange(e.target.value)} />
      </details>
    </div>
  )
}

function Danger({ label = 'Supprimer', onConfirm }) {
  const [armed, setArmed] = useState(false)
  return (
    <button type="button" className="btn small danger" onClick={() => (armed ? onConfirm() : setArmed(true))}>
      {armed ? 'Confirmer ?' : label}
    </button>
  )
}

function Moves({ arr, i, upd }) {
  return (
    <div className="btns">
      <button type="button" className="btn small" disabled={i === 0}
        onClick={() => upd((a) => { [a[i - 1], a[i]] = [a[i], a[i - 1]] })}>Monter</button>
      <button type="button" className="btn small" disabled={i === arr.length - 1}
        onClick={() => upd((a) => { [a[i + 1], a[i]] = [a[i], a[i + 1]] })}>Descendre</button>
      <Danger onConfirm={() => upd((a) => a.splice(i, 1))} />
    </div>
  )
}

function LinksEditor({ links, upd }) {
  return (
    <div className="fld">
      <span className="lbl">Liens (nom + adresse https://...)</span>
      {links.map((l, i) => (
        <div className="item" key={i}>
          <div className="g2">
            <Field label="Nom du lien" value={l.label} onChange={(v) => upd((a) => { a[i].label = v })} />
            <Field label="Adresse" type="url" value={l.url} onChange={(v) => upd((a) => { a[i].url = v })} />
          </div>
          <div className="btns"><Danger label="Retirer ce lien" onConfirm={() => upd((a) => a.splice(i, 1))} /></div>
        </div>
      ))}
      <div className="btns">
        <button type="button" className="btn small" onClick={() => upd((a) => a.push({ label: '', url: 'https://' }))}>Ajouter un lien</button>
      </div>
    </div>
  )
}

/* Paires français → anglais : [objet, clé FR, clé EN] */
function pairs(d) {
  const out = []
  const top = [['leadFr', 'leadEn'], ['aboutFr', 'aboutEn'], ['availFr', 'availEn'], ['contactFr', 'contactEn'], ['interestsTitleFr', 'interestsTitleEn'], ['skillNoteFr', 'skillNoteEn']]
  top.forEach(([f, e]) => out.push([d, f, e]))
  ;(d.interests || []).forEach((x) => out.push([x, 'fr', 'en']))
  ;(d.skills || []).forEach((x) => { out.push([x, 'name', 'nameEn']); out.push([x, 'fr', 'en']) })
  ;(d.edu || []).forEach((x) => out.push([x, 'fr', 'en']))
  ;(d.projects || []).forEach((p) => {
    ;[['titleFr', 'titleEn'], ['descFr', 'descEn'], ['bulletsFr', 'bulletsEn'], ['resultFr', 'resultEn']].forEach(([f, e]) => out.push([p, f, e]))
  })
  return out
}

function clean(d) {
  const c = clone(d)
  const okLink = (l) => l.label && safeUrl(l.url)
  c.links = c.links.filter(okLink)
  c.projects.forEach((p) => { p.links = (p.links || []).filter(okLink) })
  c.projects = c.projects.filter((p) => p.titleFr || p.titleEn)
  c.skills = c.skills.filter((k) => k.name)
  c.interests = (c.interests || []).filter((x) => x.fr || x.en)
  c.edu = c.edu.filter((e) => e.fr || e.en)
  return c
}

function Editor() {
  const [d, setD] = useState(null)
  const [msg, setMsg] = useState({ t: 'Chargement…', err: false })
  const [busy, setBusy] = useState(false)
  const [auto, setAuto] = useState(true)
  const [tab, setTabState] = useState(() => {
    try { return sessionStorage.getItem('admin-tab') || 'accueil' } catch { return 'accueil' }
  })
  const setTab = (t) => {
    setTabState(t)
    try { sessionStorage.setItem('admin-tab', t) } catch { /* ignore */ }
    window.scrollTo({ top: 0 })
  }
  const base = useRef(null)

  useEffect(() => {
    loadContent().then((c) => {
      const first = clone({ ...defaultContent, ...(c || {}) })
      base.current = clone(first)
      setD(first)
      setMsg({ t: 'Les changements sont publiés quand vous enregistrez.', err: false })
    })
  }, [])

  if (!d) return <div className="ed"><p>Chargement…</p></div>

  // upd(path-getter) helper: applique une mutation sur une copie
  const edit = (fn) => setD((cur) => { const c = clone(cur); fn(c); return c })
  const field = (key) => ({ value: d[key], onChange: (v) => edit((c) => { c[key] = v }) })

  // Traduit en anglais tout texte français modifié (ou dont l'anglais est vide) depuis le dernier enregistrement.
  // Un texte anglais que vous avez modifié vous-même n'est jamais écrasé.
  async function autoTranslate(doc) {
    const old = pairs(base.current || {})
    const now = pairs(doc)
    let n = 0
    for (let i = 0; i < now.length; i++) {
      const [o, f, e] = now[i]
      if (!String(o[f] || '').trim()) continue
      const prev = old.find(([po, pf], j) => j === i && pf === f)
      const frChanged = !prev || prev[0][f] !== o[f]
      const enTouched = prev && prev[0][e] !== o[e]
      if ((frChanged && !enTouched) || !String(o[e] || '').trim()) {
        setMsg({ t: 'Traduction en anglais… (' + (n + 1) + ')', err: false })
        o[e] = await translateFr(o[f])
        n++
      }
    }
    return n
  }

  async function save() {
    let c = clean(d)
    if (!c.name.trim()) return setMsg({ t: 'Le nom ne peut pas être vide.', err: true })
    setBusy(true)
    setMsg({ t: 'Enregistrement…', err: false })
    try {
      let n = 0
      let warn = ''
      if (auto) {
        try { n = await autoTranslate(c) } catch (e) { warn = 'Traduction impossible : ' + (e.message || 'erreur') + '. ' }
      }
      await saveContent(c)
      base.current = clone(c)
      setD(clone(c))
      setMsg({ t: warn ? warn + 'Le reste est enregistré.' : n ? 'Enregistré. ' + n + ' texte(s) traduit(s) en anglais automatiquement. Relisez-les sur le site.' : 'Enregistré. Le site public est à jour.', err: !!warn })
    } catch (e) {
      setMsg({
        t: /row-level security|permission/i.test(e.message || '')
          ? 'Ce compte n’est pas autorisé à modifier. Ajoutez-le dans portfolio_admins (voir README).'
          : 'L’enregistrement a échoué : ' + (e.message || 'erreur inconnue'),
        err: true,
      })
    }
    setBusy(false)
  }

  return (
    <div className="ed">
      <div className="ed-in">
        <h2>Modifier le site</h2>
        <nav className="tabs" role="tablist" aria-label="Sections du site">
          {TABS.map(([k, label]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k}
              className={'tab' + (tab === k ? ' on' : '')} onClick={() => setTab(k)}>{label}</button>
          ))}
        </nav>

        <section className="sec" hidden={tab !== 'accueil'}>
          <h3>Accueil : présentation, photos et CV</h3>
          <div className="g2"><Field label="Nom complet" {...field('name')} /><Field label="Lieu" {...field('location')} /></div>
          <Field label="Présentation (FR)" area {...field('leadFr')} />
          <Field label="Présentation (EN)" area {...field('leadEn')} />
          <div className="g2"><Field label="Langues (FR)" {...field('langFr')} /><Field label="Langues (EN)" {...field('langEn')} /></div>
          <div className="g2"><Field label="Disponibilité (FR)" {...field('availFr')} /><Field label="Disponibilité (EN)" {...field('availEn')} /></div>
          <div className="g2">
            <FileField label="Photo d’accueil" kind="image" folder="photos" {...field('photoMain')} />
            <FileField label="Photo « À propos »" kind="image" folder="photos" {...field('photoAbout')} />
            <FileField label="CV (PDF)" kind="pdf" folder="cv" {...field('cvUrl')} hint="Remplace le CV affiché et téléchargeable sur le site." />
          </div>
          <LinksEditor links={d.links} upd={(fn) => edit((c) => fn(c.links))} />
        </section>

        <section className="sec" hidden={tab !== 'apropos'}>
          <h3>À propos</h3>
          <Field label="Texte (FR) — séparez les paragraphes par une ligne vide" area rows={8} {...field('aboutFr')} />
          <Field label="Texte (EN)" area rows={8} {...field('aboutEn')} />
          <div className="g2"><Field label="Titre des domaines (FR)" {...field('interestsTitleFr')} /><Field label="Titre des domaines (EN)" {...field('interestsTitleEn')} /></div>
          {(d.interests || []).map((x, i) => (
            <div className="item" key={i}>
              <div className="g2">
                <Field label="Domaine (FR)" value={x.fr} onChange={(v) => edit((c) => { c.interests[i].fr = v })} />
                <Field label="Domaine (EN)" value={x.en} onChange={(v) => edit((c) => { c.interests[i].en = v })} />
              </div>
              <Moves arr={d.interests} i={i} upd={(fn) => edit((c) => fn(c.interests))} />
            </div>
          ))}
          <div className="btns">
            <button type="button" className="btn small" onClick={() => edit((c) => { c.interests = c.interests || []; c.interests.push({ fr: '', en: '' }) })}>Ajouter un domaine</button>
          </div>
        </section>

        <section className="sec" hidden={tab !== 'projets'}>
          <h3>Projets</h3>
          {d.projects.map((p, i) => {
            const up = (fn) => edit((c) => fn(c.projects[i]))
            return (
              <details className="item acc" key={i}>
                <summary><span className="nb">{i + 1}</span><span className="ttl">{p.titleFr || 'Nouveau projet'}</span><span className="sub">{(STATUS[p.status] || [''])[0]}{p.year ? ' · ' + p.year : ''}</span></summary>
                <div className="g2">
                  <Field label="Titre (FR)" value={p.titleFr} onChange={(v) => up((x) => { x.titleFr = v })} />
                  <Field label="Titre (EN)" value={p.titleEn} onChange={(v) => up((x) => { x.titleEn = v })} />
                </div>
                <div className="g2">
                  <label className="fld">
                    <span className="lbl">Statut</span>
                    <select className="in" value={p.status} onChange={(e) => up((x) => { x.status = e.target.value })}>
                      {Object.keys(STATUS).map((k) => <option key={k} value={k}>{STATUS[k][0]}</option>)}
                    </select>
                  </label>
                  <Field label="Technologies" value={p.stack} onChange={(v) => up((x) => { x.stack = v })} />
                  <Field label="Année" value={p.year} onChange={(v) => up((x) => { x.year = v })} />
                  <FileField label="Image du projet" kind="image" folder="projects" value={p.image} onChange={(v) => up((x) => { x.image = v })} />
                </div>
                <Field label="Description (FR)" area value={p.descFr} onChange={(v) => up((x) => { x.descFr = v })} />
                <Field label="Description (EN)" area value={p.descEn} onChange={(v) => up((x) => { x.descEn = v })} />
                <Field label="Ce que j'ai fait (FR) — une ligne par point" area rows={4} value={p.bulletsFr} onChange={(v) => up((x) => { x.bulletsFr = v })} />
                <Field label="Ce que j'ai fait (EN)" area rows={4} value={p.bulletsEn} onChange={(v) => up((x) => { x.bulletsEn = v })} />
                <Field label="Résultat (FR)" value={p.resultFr} onChange={(v) => up((x) => { x.resultFr = v })} />
                <Field label="Résultat (EN)" value={p.resultEn} onChange={(v) => up((x) => { x.resultEn = v })} />
                <LinksEditor links={p.links || []} upd={(fn) => up((x) => { x.links = x.links || []; fn(x.links) })} />
                <Moves arr={d.projects} i={i} upd={(fn) => edit((c) => fn(c.projects))} />
              </details>
            )
          })}
          <div className="btns">
            <button type="button" className="btn small" onClick={() => edit((c) => c.projects.push({ titleFr: '', titleEn: '', status: 'wip', stack: '', descFr: '', descEn: '', links: [], year: '', image: '', bulletsFr: '', bulletsEn: '', resultFr: '', resultEn: '' }))}>Ajouter un projet</button>
          </div>
        </section>

        <section className="sec" hidden={tab !== 'competences'}>
          <h3>Compétences</h3>
          {d.skills.map((k, i) => (
            <details className="item acc" key={i}>
              <summary><span className="nb">{i + 1}</span><span className="ttl">{k.name || 'Nouvelle compétence'}</span><span className="sub">{k.fr || ''}</span></summary>
              <div className="g2">
                <label className="fld">
                  <span className="lbl">Catégorie</span>
                  <select className="in" value={({ finance: 'quant', data: 'quant' })[k.group] || k.group || 'tools'} onChange={(e) => edit((c) => { c.skills[i].group = e.target.value })}>
                    <option value="quant">Quantitatif, économie et finance</option>
                    <option value="prog">Programmation et données</option>
                    <option value="tools">Outils et environnement</option>
                    <option value="soft">Savoir-être</option>
                  </select>
                </label>
                <Field label="Compétence (FR)" value={k.name} onChange={(v) => edit((c) => { c.skills[i].name = v })} />
                <Field label="Compétence (EN)" value={k.nameEn} onChange={(v) => edit((c) => { c.skills[i].nameEn = v })} />
                <Field label="Niveau (FR)" value={k.fr} onChange={(v) => edit((c) => { c.skills[i].fr = v })} />
                <Field label="Niveau (EN)" value={k.en} onChange={(v) => edit((c) => { c.skills[i].en = v })} />
              </div>
              <Moves arr={d.skills} i={i} upd={(fn) => edit((c) => fn(c.skills))} />
            </details>
          ))}
          <div className="btns">
            <button type="button" className="btn small" onClick={() => edit((c) => c.skills.push({ group: 'tools', name: '', nameEn: '', fr: '', en: '' }))}>Ajouter une compétence</button>
          </div>
          <Field label="Note sous les compétences (FR)" area rows={2} {...field('skillNoteFr')} />
          <Field label="Note sous les compétences (EN)" area rows={2} {...field('skillNoteEn')} />
        </section>

        <section className="sec" hidden={tab !== 'parcours'}>
          <h3>Parcours : formation</h3>
          {d.edu.map((e, i) => (
            <div className="item" key={i}>
              <div className="g2">
                <Field label="Diplôme (FR)" value={e.fr} onChange={(v) => edit((c) => { c.edu[i].fr = v })} />
                <Field label="Diplôme (EN)" value={e.en} onChange={(v) => edit((c) => { c.edu[i].en = v })} />
              </div>
              <Field label="École et dates" value={e.detail} onChange={(v) => edit((c) => { c.edu[i].detail = v })} />
              <Moves arr={d.edu} i={i} upd={(fn) => edit((c) => fn(c.edu))} />
            </div>
          ))}
          <div className="btns">
            <button type="button" className="btn small" onClick={() => edit((c) => c.edu.push({ fr: '', en: '', detail: '' }))}>Ajouter une formation</button>
          </div>
        </section>

        <section className="sec" hidden={tab !== 'contact'}>
          <h3>Contact</h3>
          <div className="g2"><Field label="Email" type="email" {...field('email')} /><Field label="Téléphone / WhatsApp" {...field('phone')} /></div>
          <Field label="Texte d’accueil (FR)" {...field('contactFr')} />
          <Field label="Texte d’accueil (EN)" {...field('contactEn')} />
        </section>
      </div>

      <div className="bar">
        <div className="in-bar">
          <span className={'msg' + (msg.err ? ' err' : '')}>{msg.t}</span>
          <label className="auto"><input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} /> Traduire le français en anglais</label>
          <a className="btn" href="/">Voir le site</a>
          <button type="button" className="btn primary" disabled={busy} onClick={save}>Enregistrer</button>
        </div>
      </div>
    </div>
  )
}

export default function Admin() {
  const [session, setSession] = useState(undefined)
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    if (!supabase) return setSession(null)
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  if (!supabase)
    return (
      <div className="login">
        <h2>Admin</h2>
        <p className="note">Supabase n’est pas configuré. Ajoutez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY (voir README), puis redéployez.</p>
      </div>
    )
  if (session === undefined) return null
  if (session) {
    return (
      <>
        <Editor />
        <div style={{ position: 'fixed', top: 12, right: 16 }}>
          <button type="button" className="btn small" onClick={() => supabase.auth.signOut()}>Se déconnecter</button>
        </div>
      </>
    )
  }
  async function login(e) {
    e.preventDefault()
    setErr('')
    const { error } = await supabase.auth.signInWithPassword({ email, password: pw })
    if (error) setErr('Email ou mot de passe incorrect.')
  }
  return (
    <form className="login" onSubmit={login}>
      <h2>Admin</h2>
      <Field label="Email" type="email" value={email} onChange={setEmail} />
      <Field label="Mot de passe" type="password" value={pw} onChange={setPw} />
      {err && <p className="note" style={{ color: 'var(--danger)' }}>{err}</p>}
      <button className="btn primary" type="submit">Se connecter</button>
    </form>
  )
}
