import React, { useRef } from 'react';
import { createRoot } from 'react-dom/client';

"use client";
import { useState, useEffect } from 'react';
const links = [['Home', './'], ['About us', './about.html'], ['Our services', './services.html'], ['Gallery', './projects.html'], ['Contact', './contact.html']];
const services: [string, string, string, string[], string][] = [['05', 'Onshore and offshore manpower sourcing', 'We source skilled personnel for onshore facilities and offshore operations, matching their technical skills to each assignment.', ['Manpower sourcing and supply for onshore and offshore assignments', 'Commission agency services', 'Welding personnel supply'], 'marine-worker-restored.webp'], ['01', 'Fabrication & welding', 'Onshore and offshore fabrication support, from workshop preparation to site requirements.', ['Onshore and offshore fabrication', 'Aluminium MIG, TIG and argon welding', 'Supply of ABS- and BV-certified welders'], 'fabrication-restored.webp'], ['02', 'Mechanical & electrical', 'Technical services supporting equipment, installations and industrial operations.', ['Mechanical services', 'Electrical services', 'Installation and engineering support'], 'pipework-restored.webp'], ['03', 'Marine support', 'Practical technical support for marine operations and the energy industry.', ['Marine support services', 'Supply of oil and marine tools', 'Supply of valves'], 'marine-restored.webp'], ['04', 'Corrosion & protection', 'Services and supplies that support asset care and safe working practices.', ['Corrosion control', 'Supply of personal protective equipment (PPE)'], 'yard-restored.webp']];
const photos = [['fabrication-restored.webp', 'Fabrication and welding'], ['marine-restored.webp', 'Marine operations'], ['yard-restored.webp', 'Fabrication yard activities'], ['pipework-restored.webp', 'Industrial pipework'], ['marine-worker-restored.webp', 'Marine technical personnel']];
const weldingPhotos = [['welding-fabrication-01.jpg', 'Steel frame finishing on deck'], ['welding-fabrication-02.jpg', 'Stauri fabrication personnel'], ['welding-fabrication-03.jpg', 'Grinding and weld preparation'], ['welding-fabrication-04.jpg', 'On-deck metal finishing'], ['welding-fabrication-05.jpg', 'Steel frame welding'], ['welding-fabrication-06.jpg', 'Steel frame assembly'], ['welding-fabrication-07.jpg', 'On-board welding work'], ['welding-fabrication-08.jpg', 'Fabrication detail work'], ['welding-fabrication-09.jpg', 'Fabricated steel access structure'], ['welding-fabrication-10.jpg', 'Workshop welding team']];
const weldingOrder = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8];
const allPhotos = [...weldingOrder.map(i => weldingPhotos[i]), ...photos];
function Arrow() {
  return <span aria-hidden="true">↗</span>;
}
function Button({
  href,
  children,
  light = false
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return <a className={'button ' + (light ? 'light' : '')} href={href}>{children}<Arrow /></a>;
}
function Customers() {
  return <><section className="customers wrap"><div className="section-label">CUSTOMER RELATIONSHIPS</div><div className="customer-heading"><h2>Companies we regularly serve.</h2><p>Frequent customers of Stauri Integrated Services Limited.</p></div><div className="customer-logos customer-logos-four">{[['exxonmobil', 'ExxonMobil', 'png'], ['was', 'West Atlantic Shipyard', 'png'], ['topaz-clean', 'Topaz Energy and Marine', 'png'], ['almina', 'Almina Marine Limited', 'png']].map(([id, name, extension]) => <div key={id}><img src={'./customer-' + id + '.' + extension} alt={name} /></div>)}</div></section><section className="customers regulatory wrap"><div className="section-label">REGULATORY BODIES</div><div className="customer-heading"><h2>Regulatory bodies</h2></div><div className="customer-logos regulatory-logos">{[['mpr', 'Ministry of Petroleum Resources', 'png'], ['abs-clean', 'ABS', 'png']].map(([id, name, extension]) => <div key={id}><img src={'./customer-' + id + '.' + extension} alt={name} /></div>)}</div></section></>;
}
function CTA() {
  return <section className="cta wrap"><div><div className="section-label">LET’S DISCUSS YOUR REQUIREMENTS</div><h2>The right support for<br />your next operation.</h2></div><Button href="./contact.html" light>Talk to our team</Button></section>;
}
function PageHead({
  label,
  title,
  body
}: {
  label: string;
  title: string;
  body: string;
}) {
  return <section className="page-head wrap"><div className="section-label">{label}</div><h1>{title}</h1><p>{body}</p></section>;
}
export default function Site({
  page = 'home'
}: {
  page?: string;
}) {
  const [photo, setPhoto] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (photo === null) opener.current?.focus();
  }, [photo]);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (photo === null) return;
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhoto(null);
      if (e.key === 'ArrowRight') setPhoto((photo + 1) % allPhotos.length);
      if (e.key === 'ArrowLeft') setPhoto((photo + allPhotos.length - 1) % allPhotos.length);
      if (e.key === 'Tab') {
        const buttons = document.querySelectorAll<HTMLButtonElement>('.lightbox button');
        const first = buttons[0],
          last = buttons[buttons.length - 1];
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      }
    };
    window.addEventListener('keydown', fn);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', fn);
      document.body.style.overflow = prev;
    };
  }, [photo]);
  function enquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Name: ${data.get('name')}\nCompany: ${data.get('company') || 'Not provided'}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\nService: ${data.get('service')}\n\n${data.get('message')}`;
    setPrepared(body);
  }
  const [prepared, setPrepared] = useState('');
  const [selectedService, setSelectedService] = useState('General enquiry');
  useEffect(() => {
    if (page === 'contact') {
      const value = new URLSearchParams(window.location.search).get('service');
      if (value && services.some(s => s[1] === value)) setSelectedService(value);
    }
  }, [page]);
  return <><a className="skip" href="#main">Skip to content</a><div className="utility"><div className="wrap"><span>Engineering. Fabrication. Marine support.</span><a href="./contact.html">Enquiry preview</a></div></div><header><div className="nav wrap"><a className="brand" href="./" aria-label="Stauri Integrated Services Limited home"><img src="./sisl-logo.png" alt="SISL" /><span>STAURI INTEGRATED<br /><b>SERVICES LIMITED</b></span></a><button className="menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="navigation">{menu ? 'Close ✕' : 'Menu ☰'}</button><nav id="navigation" className={menu ? 'open' : ''} aria-label="Main navigation">{links.map(([label, url]) => <a key={url} href={url} aria-current={(page === 'home' ? './' : './' + page + '.html') === url ? 'page' : undefined}>{label}</a>)}</nav><a className="nav-cta" href="./contact.html">Make an enquiry <Arrow /></a></div></header><main id="main">
 {page === 'home' && <><section className="hero"><div className="hero-image"><img src="./marine-restored.webp" alt="Digitally restored view of a vessel and tugboat from the Stauri company profile" fetchPriority="high" /></div><div className="hero-copy wrap"><div className="hero-inner"><div className="section-label">OUR PRIMARY SERVICE</div><h1>Manpower sourcing<br /><em>onshore &amp; offshore</em></h1><p>Stauri sources skilled personnel for onshore facilities and offshore operations, matching technical skills to each assignment.</p><div className="hero-actions"><Button href="./contact.html?service=Onshore%20and%20offshore%20manpower%20sourcing">Request personnel</Button><a className="text-link" href="./services.html#service-05">Explore this service <span>→</span></a></div></div></div><div className="hero-caption">STAURI INTEGRATED SERVICES LIMITED <span>PORT HARCOURT, NIGERIA</span></div></section><div className="capability-bar wrap"><span>Onshore & offshore manpower sourcing</span><span>Fabrication & welding</span><span>Mechanical & electrical services</span></div><section className="intro wrap"><div className="section-label">PRACTICAL EXPERTISE. INTEGRATED DELIVERY.</div><div className="intro-grid"><h2>Technical capability.<br />A dependable approach.</h2><div><p>Stauri Integrated Services Limited specialises in sourcing skilled personnel for onshore and offshore operations. We also provide fabrication, maintenance, installation and engineering services.</p><p>Based in Rivers State, we bring skilled personnel and a commitment to accurate, prompt and reliable service to the energy industry.</p><a className="under-link" href="./services.html#service-05">Explore manpower sourcing <Arrow /></a></div></div></section><section className="service-overview"><div className="wrap"><div className="section-top"><div><div className="section-label">WHAT WE DO</div><h2>Support across<br />your operations.</h2></div><a className="under-link" href="./services.html">View all services <Arrow /></a></div><div className="service-grid">{services.slice(0, 3).map(([n, title, desc,, img], index) => <a className="service-card" href={'./services.html#service-' + n} key={n}><img src={'./' + img} alt="" loading="lazy" /><div><span className="number">{index === 0 ? "Primary service" : String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{desc}</p><span className="card-arrow" aria-hidden="true">↗</span></div></a>)}</div></div></section><section className="commitment wrap"><img src="./yard-restored.webp" alt="Digitally restored fabrication yard scene from the Stauri company profile" loading="lazy" /><div><div className="section-label">HOW WE WORK</div><h2>Safety and quality<br />at every stage.</h2><p>Our HSE policy places people, assets and the environment at the centre of our operations. Our quality policy focuses on service consistency, compliance and continual improvement.</p><a className="under-link" href="./about.html#commitments">Our commitments <Arrow /></a></div></section><Customers /><CTA /></>}
 {page === 'about' && <><PageHead label="ABOUT STAURI" title="People. Capability. Commitment." body="Integrated technical services for the demands of the energy industry." /><section className="about-story wrap"><img src="./marine-worker-restored.webp" alt="Digitally restored image of a marine worker from Stauri’s company profile" /><div><div className="section-label">WHO WE ARE</div><h2>A practical partner for<br />technical operations.</h2><p>Stauri Integrated Services Limited is a corporate organisation offering technical services across onshore and offshore fabrication, maintenance, installation and engineering for the energy industry.</p><p>We focus on accurate, prompt and reliable service, drawing on skilled personnel and effective working methods to create value for our clients.</p><p className="registration">Company registration: Nigeria</p><a className="under-link" href="https://stauriintegratedservices.com/">Visit company website <Arrow /></a></div></section><section className="values wrap"><article><span>01 / OUR MISSION</span><h2>Deliver value through<br />integrated services.</h2><p>To deliver effective integrated services, create employment and bring economic value to our stakeholders.</p></article><article><span>02 / OUR VISION</span><h2>Compete through<br />professional expertise.</h2><p>To provide competitive services to the oil and gas industry, working with talented professionals and pursuing leadership in our areas of business.</p></article></section><section id="commitments" className="policies wrap"><div className="section-label">OUR OPERATING COMMITMENTS</div><h2>Responsible work.<br />Consistent standards.</h2><details open><summary>Health, safety & environment <span>+</span></summary><div><p>Our policy is to prevent injury, property loss and environmental harm by identifying hazards, managing risk and promoting safe working conditions.</p><ul><li>Maintain safe systems of work and safe access.</li><li>Stop work when an uncontrolled risk affects people, assets or the environment.</li><li>Provide information, training, supervision and protective equipment.</li><li>Communicate safety procedures and involve employees and relevant stakeholders.</li><li>Support compliance and continual improvement in HSE performance.</li></ul></div></details><details><summary>Quality assurance <span>+</span></summary><div><p>Our quality policy commits to continual improvement of the quality management system and the services we deliver.</p><ul><li>Focus on customer satisfaction and service integrity.</li><li>Work to relevant statutory and regulatory requirements.</li><li>Develop personnel competence and maintain a safe working environment.</li><li>Make quality the responsibility of everyone involved in delivery.</li></ul></div></details><details><summary>Our business principles <span>+</span></summary><div><p>Openness, fairness and integrity guide our corporate activities. We aim to provide safe, efficient and reliable services while continuously improving how we work.</p></div></details></section><CTA /></>}
 {page === 'services' && <><PageHead label="OUR SERVICES" title="Manpower sourcing and technical services" body="Our primary service is sourcing skilled personnel for onshore and offshore operations. We also provide fabrication, engineering and marine support." /><section className="service-list wrap">{services.map(([n, title, desc, items, img], index) => <article id={'service-' + n} key={n}><div className="service-detail-copy"><span className="service-num">{index === 0 ? "PRIMARY SERVICE" : String(index + 1).padStart(2, "0")}</span><h2>{title}</h2><p>{desc}</p>{n === "05" && <div className="manpower-details"><h3>Onshore manpower sourcing</h3><p>We source personnel for land-based assignments, including fabrication, welding, maintenance and installation support. Share the worksite, trade, team size and schedule so we can assess your requirements.</p><h3>Offshore manpower sourcing</h3><p>We source skilled personnel for offshore and marine assignments. Tell us the roles, required certifications, assignment duration and mobilisation arrangements so we can assess the personnel needed.</p></div>}<ul>{(items as string[]).map(s => <li key={s}>{s}</li>)}</ul><a className="under-link" href={'./contact.html?service=' + encodeURIComponent(title as string)}>Enquire about this service <Arrow /></a></div><img src={'./' + img} alt={title as string} loading="lazy" /></article>)}</section><div className="service-note wrap"><h3>Tell us what your operation needs.</h3><p>Scope, personnel requirements, technical specifications and delivery arrangements are agreed for each enquiry.</p></div><CTA /></>}
 {page === 'projects' && <><PageHead label="GALLERY / OUR WORK" title="Welding and fabrication jobs" body="A selection of Stauri’s welding, steel fabrication and metal finishing work, on board and in the workshop." /><section className="welding-gallery wrap" aria-label="Welding and fabrication jobs">{weldingOrder.map(i => {
            const [src, title] = weldingPhotos[i];
            return <button key={src} className={'welding-tile ' + (i === 9 ? 'welding-feature' : '')} onClick={e => {
              opener.current = e.currentTarget;
              setPhoto(weldingOrder.indexOf(i));
            }} aria-label={'Enlarge ' + title}><div className="welding-image"><img src={'./' + src} alt={title} className={'photo-tone-' + (i + 1)} loading={i === 9 ? 'eager' : 'lazy'} width={i === 9 ? 1280 : 810} height={i === 9 ? 640 : 1080} /><span className="zoom-icon" aria-hidden="true">↗</span></div><div className="welding-caption"><span>{String(weldingOrder.indexOf(i) + 1).padStart(2, '0')}</span><h2>{title}</h2><span aria-hidden="true">View photo ↗</span></div></button>;
          })}</section><section className="profile-gallery-heading wrap"><div className="section-label">MORE FROM OUR OPERATIONS</div><h2>Marine and industrial activities</h2><p>Selected photos from the Stauri company profile, digitally restored for clarity.</p></section><section className="gallery wrap" aria-label="Marine and industrial gallery">{photos.map(([src, title], i) => <button key={src} className={'gallery-item gallery-' + i} onClick={e => {
            opener.current = e.currentTarget;
            setPhoto(weldingPhotos.length + i);
          }} aria-label={'Enlarge ' + title}><img src={'./' + src} alt={title} loading="lazy" /><span><b>{title}</b><span aria-hidden="true">↗</span></span></button>)}</section><div className="gallery-note wrap"><p>Specific project names, client assignments and completion dates are not listed.</p><a className="under-link" href="https://stauriintegratedservices.com/">Visit company website <Arrow /></a></div><Customers /><CTA />{photo !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={allPhotos[photo][1]} onClick={() => setPhoto(null)}><button className="lightbox-close" autoFocus onClick={() => setPhoto(null)}>Close ✕</button><figure onClick={e => e.stopPropagation()}><img src={'./' + allPhotos[photo][0]} alt={allPhotos[photo][1]} className={photo < weldingPhotos.length ? 'photo-tone-' + (weldingOrder[photo] + 1) : undefined} /><figcaption>{allPhotos[photo][1]}</figcaption><div className="lightbox-navigation"><button onClick={() => setPhoto((photo + allPhotos.length - 1) % allPhotos.length)} aria-label="Previous photo">← Previous</button><span>{photo + 1} / {allPhotos.length}</span><button onClick={() => setPhoto((photo + 1) % allPhotos.length)} aria-label="Next photo">Next →</button></div></figure></div>}</>}
 {page === 'contact' && <><PageHead label="CONTACT STAURI" title="Let’s discuss your requirements." body="Share the scope of your next assignment. Our team can discuss the services, personnel and support you need." /><section className="contact-layout wrap"><div className="contact-info"><div className="section-label">GET IN TOUCH</div><h2>Speak with our team.</h2><p>Port Harcourt, Rivers State, Nigeria</p></div><form className="enquiry-form" onSubmit={enquiry}><h2>Prepare an enquiry</h2><p>Preview your enquiry locally. Nothing will be sent.</p><div className="form-row"><label>Your name *<input name="name" required autoComplete="name" maxLength={120} /></label><label>Company<input name="company" autoComplete="organization" maxLength={160} /></label></div><div className="form-row"><label>Email address *<input name="email" type="email" required autoComplete="email" /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" /></label></div><label>Service of interest<select name="service" value={selectedService} onChange={e => setSelectedService(e.target.value)}><option>General enquiry</option>{services.map(s => <option key={s[0]}>{s[1]}</option>)}</select></label><label>How can we help? *<textarea name="message" required rows={6} maxLength={4000} placeholder="Tell us about the scope, location and support you need." /></label><p className="form-note">Please share business enquiry details only. Do not include sensitive documents or personal information.</p><button className="button" type="submit">Preview enquiry <Arrow /></button>{prepared && <p className="form-status" role="status"><span style={{
                whiteSpace: "pre-wrap"
              }}>{prepared}</span></p>}</form></section></>}
 </main><footer><div className="wrap footer-top"><a className="brand" href="./"><img src="./sisl-logo.png" alt="SISL" /><span>STAURI INTEGRATED<br /><b>SERVICES LIMITED</b></span></a><p>Integrated technical services.<br />Onshore and offshore.</p><a className="footer-email" href="./contact.html">Start a conversation <Arrow /></a></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Stauri Integrated Services Limited. Nigeria.</span><nav aria-label="Footer navigation"><a href="./about.html">About</a><a href="./services.html">Services</a><a href="./contact.html">Contact</a></nav><span>Website by PrimeWorks Africa</span></div></footer></>;
}
const page = location.pathname.split('/').pop()?.replace('.html','').replace('index','') || 'home';
createRoot(document.getElementById('root')!).render(<Site page={page} />);
