import { Card, Kicker, Logo } from './ui.jsx'
import Chart from './Chart.jsx'

/*
  All copy on this page is taken unchanged from the previous version of the site
  (now kept at classic/index.html). Values that have not been measured yet —
  mg Cu per mL resin, number of recharge cycles, metal selectivity — are stated
  as not yet measured, exactly as before. Do not add numbers here.
*/

const Img = ({ name, w, h, alt, sizes = '100vw', className, eager }) => (
  <img
    className={className}
    src={`assets/images/web/${name}-${w}.webp`}
    srcSet={`assets/images/web/${name}-800.webp 800w, assets/images/web/${name}-${w}.webp ${w}w`}
    sizes={sizes}
    width={w}
    height={h}
    alt={alt}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
  />
)

/* ------------------------------------------------------------------ HERO */
export function Hero() {
  return (
    <section className="scene hero" id="top" data-scene="hero" aria-label="Introduction">
      <div className="hero-inner wrap">
        <p className="kicker hero-kicker" data-hero-fade>Conrad Challenge 2026–2027 &nbsp;·&nbsp; Energy &amp; Environment</p>
        <h1 className="hero-title" data-hero-title>
          <span className="ht-line">The copper is already</span>{' '}
          <span className="ht-line">out of the ground.</span>{' '}
          <span className="ht-line ht-accent">It is leaving in</span>{' '}
          <span className="ht-line ht-accent">the wastewater.</span>
        </h1>
        <div className="hero-foot">
          <p className="lede" data-hero-lede>
            We are building a copper-recovery system around a human protein. Human metallothionein-2A
            carries twenty cysteines in sixty-one amino acids, and those sulfurs hold copper tightly
            enough to pull it out of streams that are too dilute for conventional recovery. We anchor
            the protein to reusable resin, capture the copper, release it in a small volume, and then
            recharge the same resin with fresh bacterial lysate — so the consumable is the protein,
            not the column.
          </p>
          <div className="hero-meta" data-hero-fade>
            <span className="chip">Three student researchers</span>
            <span className="chip">IRISEDU STEM Research, Republic of Korea</span>
            <span className="chip">Laboratory work in progress — Day 1 of 3 complete</span>
          </div>
        </div>
      </div>
      <div className="scrollcue" aria-hidden="true"><span>Scroll</span><i /></div>
    </section>
  )
}

/* ------------------------------------------------------------------ STORY */
export function Story() {
  return (
    <section className="scene" id="story" data-scene="story">
      <div className="wrap">
        <Kicker n="01">Our story</Kicker>
        <h2 data-split>We started from a number that did not sit right</h2>

        <div className="story-read" data-scrub-words>
          <p>
            Copper averaged about <strong>US$13,395 per tonne</strong> on the London Metal Exchange
            across 2026, roughly 35% above the 2025 average, and the International Energy Agency
            expects committed mine supply to fall 25–30% short of demand by 2035. In the same
            world, a plating shop pays a chemical bill to strip copper out of its rinse water and
            then pays a second time to haul the resulting sludge away as hazardous waste. The metal
            is bought, used, dissolved, and then paid for twice on its way to a landfill.
          </p>
          <p>
            That is not a mining problem. It is a capture problem, and it exists because the tools we
            have were designed for concentrated feeds. Solvent extraction wants leach liquor.
            Cementation wants acid etchant. Neither is built for a near-neutral stream carrying tens
            of micromolar copper — which is exactly what most factories discharge.
          </p>
          <p>
            So we went looking for a ligand that works at those concentrations, and found one that
            evolution had already optimised: the protein our own cells use to hold copper safely.
          </p>
        </div>

        <div className="bento bento-story">
          <Card className="b-mission tall" data-reveal>
            <span className="num">Mission</span>
            <h3>Make dilute copper worth recovering</h3>
            <p>
              Give industrial plants a way to take copper back out of the water they already treat,
              at concentrations where every existing method loses money.
            </p>
          </Card>
          <Card className="b-vision accent-patina" data-reveal>
            <span className="num">Vision</span>
            <h3>A factory where no metal leaves as sludge</h3>
            <p>
              Metal recovery should be a line of revenue on a plant's books, not a line of cost.
              We want the default answer to a dilute metal stream to be “recover it”,
              not “neutralise it”.
            </p>
          </Card>
          <Card className="b-v1" data-reveal>
            <span className="num">Value 01</span>
            <h3>The number before the claim</h3>
            <p>
              We do not have a cost per kilogram of recovered copper yet, because we have not measured
              capacity per millilitre of resin. So we say that, and we designed Day 2 and Day 3 to
              produce exactly those two numbers rather than estimate them.
            </p>
          </Card>
          <Card className="b-v2" data-reveal>
            <span className="num">Value 02</span>
            <h3>Circular by construction</h3>
            <p>
              The expensive part of an affinity column is the resin. Our cycle is designed so the resin
              stays and the protein is replaced, which moves the recurring cost from chromatography
              media to a few litres of bacterial culture.
            </p>
          </Card>
          <Card className="b-v3" data-reveal>
            <span className="num">Value 03</span>
            <h3>Credit where it is due</h3>
            <p>
              Metallothionein has been used for metal biosorption since the 2000s, and GST-fusion
              chromatography is routine. We cite the prior art, name what is genuinely ours, and list
              every source at the bottom of this page.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ MARQUEE */
export function Marquee({ words, tone = 'copper' }) {
  const row = words.map((w, i) => (
    <span key={i} className="mq-item">{w}<i aria-hidden="true">◦</i></span>
  ))
  return (
    <div className={'marquee tone-' + tone} aria-hidden="true">
      <div className="mq-track" data-marquee>
        <div className="mq-row">{row}</div>
        <div className="mq-row">{row}</div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ BAND */
export function Band() {
  return (
    <div className="band scene" data-scene="band" data-band>
      <div className="band-media">
        <Img name="ewaste-copper-traces" w={1600} h={900} alt="Macro view of discarded printed circuit boards with exposed copper traces and loose copper wire." />
      </div>
      <div className="band-capt wrap">
        <p data-split>62 million tonnes of electronic waste a year. Less than a quarter of it is formally recycled.</p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ PROBLEM */
export function Problem() {
  return (
    <section className="scene" id="problem" data-scene="problem">
      <div className="wrap">
        <Kicker n="02">The opportunity</Kicker>
        <h2 data-split>Record copper prices, and most of it never comes back</h2>
        <p className="lede" data-reveal>
          Electronic waste is the largest above-ground copper deposit nobody is mining properly.
          Three quarters of it is never formally recycled.
        </p>

        <div className="bento bento-stats" id="stats">
          <div className="stat s-big" data-reveal>
            <b data-count="13395" data-prefix="$" data-suffix="/t">$13,395/t</b>
            <span>LME copper average across 2026, about 35% above the 2025 average</span>
          </div>
          <div className="stat" data-reveal>
            <b data-count="62" data-suffix=" Mt">62 Mt</b>
            <span>Electronic waste generated in 2022, heading for 82 Mt by 2030</span>
          </div>
          <div className="stat s-patina" data-reveal>
            <b data-count="22.3" data-decimals="1" data-suffix="%">22.3%</b>
            <span>Share of that e-waste formally collected and recycled</span>
          </div>
          <div className="stat" data-reveal>
            <b data-count="19" data-prefix="$" data-suffix="B">$19B</b>
            <span>Value of the copper contained in a single year of e-waste</span>
          </div>
        </div>

        <div className="grid2 gap-top">
          <div data-reveal>
            <h3>Where our copper actually is</h3>
            <p>
              We are not targeting ore. We are targeting copper that is already above ground and
              already dissolved: electroplating rinse water, spent printed-circuit-board etchant, and
              acid mine drainage. Today these streams are neutralised as waste rather than mined as a
              resource, and the copper leaves in the sludge.
            </p>
          </div>
          <div data-reveal>
            <h3>Why nobody has taken it</h3>
            <p>
              Because at tens of micromolar, recovery costs more than the metal is worth — with
              current tools. Chelating ion-exchange resins can do the chemistry, but the resin itself
              is the consumable, and chelating resins cost several times a standard one. Replace the
              resin often enough and the economics close again.
            </p>
          </div>
        </div>

        <h3 className="gap-top" data-reveal>Existing methods, and where each one breaks</h3>
        <div className="tablewrap" data-reveal>
          <table>
            <thead>
              <tr><th>Method</th><th>Designed for</th><th>Why it struggles on a dilute stream</th></tr>
            </thead>
            <tbody>
              <tr><td>Solvent extraction &amp; electrowinning</td><td>Mine leach liquor</td><td>Needs a concentrated feed and a large organic solvent inventory</td></tr>
              <tr><td>Cementation on scrap iron</td><td>Acidic PCB etchant</td><td>Consumes iron, generates sludge, and separates nothing</td></tr>
              <tr><td>Neutralisation &amp; precipitation</td><td>Mixed plating effluent</td><td>Copper leaves as hazardous sludge rather than as a product</td></tr>
              <tr><td>Chelating ion-exchange resin</td><td>Dilute acidic wastewater</td><td>The resin is the consumable, and chelating resins cost more than standard ones</td></tr>
              <tr className="ours"><td>GST-MT2A affinity resin <em>(this project)</em></td><td>Dilute, near-neutral streams</td><td>Only the protein is consumed; the resin is washed and reloaded</td></tr>
            </tbody>
          </table>
        </div>
        <p className="muted small" data-reveal>
          Sources: Kim, Jang &amp; Kim, <em>Resources Recycling</em> 2021 (cementation of COF etchant);
          selective recovery of copper using bis-picolylamine chelating resins,
          <em> Scientific Reports</em> 2024. Full list in <a href="#sources">Sources</a>.
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ MODEL (after the cycle) */
export function ModelAfter() {
  return (
    <div className="wrap model-after">
      <div className="cyc-compare" data-reveal>
        <div>
          <span>Conventional chelating column</span>
          <strong>consumable = the resin</strong>
        </div>
        <div className="win">
          <span>This system</span>
          <strong>consumable = a few litres of bacterial culture</strong>
        </div>
      </div>

      <p className="figcap" data-reveal>
        <strong>Figure 1. The GST-MT2A copper recovery cycle.</strong> The cycle is the one described
        in our project report: load, capture, recover, then recharge the same resin from crude lysate.
        Two prototype formats are being built in parallel — a disposable gravity-flow cartridge
        and a stirred batch vessel, each holding 1&nbsp;mL of GST-MT2A bound to Glutathione Sepharose
        4B. The cycle is tested on model CuSO₄ solution first, then on CuO powder dissolved in
        deionised water as a stand-in for a real industrial stream. The four step images are
        AI-generated concept renders made for this website; they are illustrations of each step, not
        photographs of our apparatus and not to scale. See the disclosure in{' '}
        <a href="#sources">Sources</a>.
      </p>

      <div className="grid2 formats gap-top">
        <div className="photo" data-parallax>
          <Img name="prototype-cartridge-batch" w={1536} h={1024} sizes="(max-width: 820px) 100vw, 50vw" alt="Concept render of two prototype formats: a clear gravity-flow column packed with amber resin beads, and a clear batch vessel holding the same beads in pale green liquid." />
        </div>
        <div data-reveal>
          <h3>The two formats we are building</h3>
          <p>
            <strong>A — gravity-flow cartridge.</strong> A disposable column packed with 1 mL of
            GST-MT2A bound to Glutathione Sepharose 4B. The copper-bearing solution runs through under
            gravity; the eluate comes off the tip.
          </p>
          <p>
            <strong>B — stirred batch vessel.</strong> The same 1 mL of resin mixed into the
            solution for 30 minutes to 3 hours, then separated by filtration or settling. Slower, but
            it tolerates a dirty feed that would block a column.
          </p>
          <p className="muted small">
            Concept render, AI-generated for this website. Not a photograph of a built prototype, and
            not to scale — see the disclosure in <a href="#sources">Sources</a>.
          </p>
        </div>
      </div>

      <div className="bento bento-benefits gap-top">
        <Card className="wide" data-reveal>
          <span className="num">Benefit 01</span>
          <h3>The recurring cost collapses</h3>
          <p>
            In a chelating column, fouling means throwing away the resin. Here the glutathione resin
            is washed and recharged, so what you buy again and again is culture medium, not
            chromatography media.
          </p>
        </Card>
        <Card className="accent-patina" data-reveal>
          <span className="num">Benefit 02</span>
          <h3>No protein purification step</h3>
          <p>
            The GST tag binds glutathione resin selectively straight out of a complex lysate. That
            deletes the most expensive and most skill-dependent step of protein production —
            and it is why a plant could in principle recharge on site.
          </p>
        </Card>
        <Card data-reveal>
          <span className="num">Benefit 03</span>
          <h3>Capture you can read on a plate reader</h3>
          <p>
            Cu(I)–thiolate clusters luminesce: excite near 300 nm and bound copper emits near
            600 nm. The signal only exists when protein and copper are both present, so capture
            becomes a number without ICP-MS.
          </p>
        </Card>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ SCIENCE */
export function Science() {
  return (
    <section className="scene" id="science" data-scene="science">
      <div className="wrap">
        <Kicker n="04">The science</Kicker>
        <h2 data-split>Why MT2A: sixty-one amino acids, twenty of them cysteine</h2>

        <div className="bignums" aria-hidden="true">
          <div><b data-count="61">61</b><span>amino acids</span></div>
          <div className="patina"><b data-count="20">20</b><span>cysteines</span></div>
        </div>

        <figure className="photo science-photo" data-parallax>
          <Img name="mt2a-resin-bead-render" w={1536} h={1024} sizes="(max-width: 820px) 100vw, 1100px" alt="Illustration of copper ions in dark water being captured by teal protein structures anchored to a porous amber resin bead." />
          <figcaption className="muted small">
            Artist's impression of capture on the bead, AI-generated for this website. It is not a
            structural model of MT2A and the shapes are not drawn from a crystal structure — see
            the disclosure in <a href="#sources">Sources</a>.
          </figcaption>
        </figure>

        <div className="grid2 gap-top">
          <div data-reveal>
            <p>
              Human metallothionein-2A is a small protein in which roughly one residue in three is a
              cysteine. Those cysteine sulfurs hold metal in two thiolate clusters rather than at a
              single site, which is why the protein's capacity is unusual for its size: rabbit liver
              Zn-MT2 binds up to twelve Cu(I) ions, and titration of human MT1A passes through
              Cu₆, Cu₁₀ and Cu₁₃ species.
            </p>
            <p>
              Two properties make it practical rather than merely interesting. First, Cu(II) is
              reduced to Cu(I) as it binds, so a CuSO₄ feed is captured without adding a separate
              reducing agent. Second, the resulting Cu(I)–thiolate clusters luminesce, which
              gives us a read-out we can actually run at our bench.
            </p>
          </div>
          <div data-reveal>
            <h3>What is genuinely new here</h3>
            <p><strong>The ligand is a human protein, used outside the cell.</strong>{' '}
              Earlier work expressed metallothionein inside <em>E. coli</em> and let whole cells soak up
              metal, which makes the biomass the product. Putting GST-MT2A on resin means capture
              happens outside the cell and the copper can be eluted.</p>
            <p><strong>The consumable is the protein, not the resin.</strong>{' '}
              This is the economic claim, and it is the one Day 3 is designed to test.</p>
            <p><strong>Crude lysate loads directly.</strong>{' '}
              No purification, which is where protein-based processes usually lose.</p>
            <div className="notice">
              <p><strong>What is not new, and we say so.</strong> Metallothionein has been used for metal
                biosorption since the 2000s, and GST-fusion chromatography is routine laboratory practice.
                The combination, and the cost structure it creates, is our claim — not the chemistry
                of either part.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ EVIDENCE */
export function Evidence() {
  return (
    <section className="scene" id="evidence" data-scene="evidence">
      <div className="wrap">
        <Kicker n="05">Evidence so far</Kicker>
        <h2 data-split>Gene, protein, and a copper signal that only appears with the protein in the well</h2>
        <p className="lede" data-reveal>
          Three of the four things we need are done. The fourth — milligrams of copper per
          millilitre of resin, and how many recharges the resin survives — is what the remaining
          laboratory days are for.
        </p>

        <div className="bento bento-evidence">
          <Card data-reveal>
            <span className="num">Gene &nbsp;·&nbsp; confirmed</span>
            <h3>MT2A amplified from human cDNA</h3>
            <p>
              Amplified by PCR (35 cycles, 60&nbsp;°C annealing) from cDNA prepared from liver,
              breast and brain cancer cell lines, run on a 1% agarose gel. The band was too faint on the
              LED transilluminator and only became clear on a chemiluminescence imager — a useful
              lesson in not calling a reaction failed before the right detector has been tried.
            </p>
          </Card>
          <Card data-reveal>
            <span className="num">Protein &nbsp;·&nbsp; confirmed</span>
            <h3>GST-MT2A expressed and purified</h3>
            <p>
              Expressed in <em>E.&nbsp;coli</em> BL21(DE3) under three induction regimes
              (37&nbsp;°C/4&nbsp;h, 30&nbsp;°C/6&nbsp;h, 16&nbsp;°C overnight). All three
              express the fusion at the expected size; the 16&nbsp;°C overnight condition yields the
              most eluted protein, because recovery follows folding rather than expression. Purification
              scaled to a 500&nbsp;mL culture.
            </p>
          </Card>
          <Card className="accent-copper" data-reveal>
            <span className="num">Function &nbsp;·&nbsp; preliminary</span>
            <h3>Copper captured, 5.2× over buffer</h3>
            <p>
              In the preliminary luminescence assay, GST-MT2A with 100&nbsp;µM copper gave
              <strong> 5.2 times</strong> the signal of buffer with the same copper, and the signal scaled
              with the copper added. This assay was run by our supervisor before the student sessions
              began, and is labelled as such throughout our report.
            </p>
          </Card>
        </div>

        <Chart />

        <div className="grid2 gap-top">
          <div data-reveal>
            <h3>What these results do not yet show</h3>
            <p>
              The identity of the ~31&nbsp;kDa band is inferred from its apparent size against the
              marker ladder and its induction dependence, not confirmed by immunoblot. No densitometry
              or protein assay was run, so “stronger” and “fainter” on our gels
              are visual comparisons. Coomassie staining is not linear, so we do not use band intensity
              to estimate how much protein was recovered. And the preliminary capture assay was run in
              solution, not on resin.
            </p>
          </div>
          <div data-reveal>
            <h3>The four risks, and how each is tested</h3>
            <ul className="risks">
              <li><strong>Other metals compete for the same cysteines</strong>
                <span>Run the capture assay with Ni, Zn, Cd and Pb alongside copper and compare signals</span></li>
              <li><strong>Cysteine thiolates oxidise and the protein dies</strong>
                <span>Keep a reducing agent in the buffer; measure capture on resin stored for one week</span></li>
              <li><strong>Crude lysate varies between batches</strong>
                <span>Fix OD at induction and lysate volume per mL of resin; record capture every cycle</span></li>
              <li><strong>Resin cost</strong>
                <span>A commercial question, not an experimental one — answered by how many cycles the resin survives</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ BUSINESS */
export function Business() {
  return (
    <section className="scene" id="business" data-scene="business">
      <div className="wrap">
        <Kicker n="06">Market &amp; business model</Kicker>
        <h2 data-split>Our buyer already pays to take copper out of its water</h2>
        <p className="lede" data-reveal>
          We are not asking a plant to adopt a new goal. We are offering a cheaper way to do something
          it is already doing under a discharge permit — and handing it back a product.
        </p>

        <div className="bento bento-market">
          <Card className="m-tam" data-reveal>
            <span className="num">Total market</span>
            <h3>Selective metal-capture media, worldwide</h3>
            <p>
              Published estimates for chelating ion-exchange resins range from roughly $0.45B to about
              $1.8B depending on scope. They disagree by a factor of four because each house counts
              something different, so we quote the range rather than pick the flattering end.
            </p>
          </Card>
          <Card className="m-sam accent-patina" data-reveal>
            <span className="num">Served market</span>
            <h3>Korean PCB, plating and surface treatment</h3>
            <p>
              The Banwol–Sihwa eco-industrial park alone concentrates PCB, surface-treatment and
              metalworking firms that discharge waste acid and alkali. We intend to size this segment
              from discharge permits rather than from a top-down market report.
            </p>
          </Card>
          <Card className="m-som" data-reveal>
            <span className="num">Beachhead</span>
            <h3>Two to three paid pilot cartridges</h3>
            <p>
              Priced against what a plant currently spends on neutralisation chemicals and hazardous
              sludge disposal per cubic metre of effluent — not against the price of a resin.
            </p>
          </Card>
          <Card className="m-money" data-reveal>
            <h3>Where the money comes from</h3>
            <p>
              <strong>Cartridge</strong>, sold once, with the resin inside.<br />
              <strong>Recharge lysate</strong>, sold on subscription, every cycle.<br />
              <strong>Assay service</strong>, reading capture and residual copper.
            </p>
            <h3 className="gap-sm">Where the cost sits</h3>
            <p>
              <strong>One-off:</strong> glutathione resin, the only costly material.<br />
              <strong>Recurring:</strong> culture medium, induction, lysis, labour.<br />
              <strong>Avoided:</strong> protein purification, which we skip entirely.
            </p>
          </Card>
          <Card className="m-unit accent-copper" data-reveal>
            <h3>We do not have a unit cost yet, and we will not invent one</h3>
            <p>
              Price per kilogram of recovered copper rests on two numbers we have not measured:
              milligrams of copper captured per millilitre of resin per cycle, and how many recharges
              the resin survives before capacity falls off.
            </p>
            <p>
              Our remaining two laboratory days are designed to produce exactly those two numbers. Until
              they exist, any cost model we published would be a guess dressed as a finding.
            </p>
            <p className="muted small">
              Benchmark to beat: the plant's current cost of neutralisation chemicals plus hazardous
              sludge disposal, per cubic metre of effluent treated.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ ROADMAP */
export function Roadmap() {
  const steps = [
    { tag: 'Day 1 · complete', cls: 'done', h: 'Gene and protein', p: 'MT2A amplified from human cDNA; GST-MT2A expressed and confirmed on SDS-PAGE.' },
    { tag: 'Day 2 · next', cls: 'now', h: 'Capture on resin', p: 'Bind GST-MT2A to Glutathione Sepharose 4B, load CuSO₄, wash, elute with 10 mM glutathione, read capture.' },
    { tag: 'Day 3 · planned', cls: '', h: 'Does the cycle close?', p: 'Recharge the used resin with fresh lysate, repeat the capture, and compare cycle 2 against cycle 1.' },
    { tag: 'Beyond · open', cls: '', h: 'Capacity and selectivity', p: 'mg Cu per mL resin, selectivity against Ni, Zn, Cd and Pb, and a real CuO-derived feed.' },
  ]
  return (
    <section className="scene roadmap" id="roadmap" data-scene="roadmap">
      <div className="road-pin">
        <div className="wrap">
          <Kicker n="07">Roadmap</Kicker>
          <h2 data-split>From a gel photograph to a number a plant manager can act on</h2>
        </div>
        <div className="road-viewport">
          <div className="road-track" data-road-track>
            <div className="road-line" aria-hidden="true"><i data-road-fill /></div>
            {steps.map((s, i) => (
              <div key={i} className={'road-step ' + s.cls}>
                <span className="road-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="tag">{s.tag}</span>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ TEAM */
export function Team() {
  const people = [
    ['YH', 'Yunwoo Ha', 'Molecular work: PCR of MT2A from human cDNA, agarose gel analysis, SDS-PAGE sample preparation.'],
    ['YS', 'Yugeon Seok', 'Protein expression and purification fractions; preparation of the capture and elution protocol.'],
    ['MK', 'Minhee Kim', 'Assay design and data analysis; market and cost research for the business model.'],
  ]
  return (
    <section className="scene" id="team" data-scene="team">
      <div className="wrap">
        <Kicker n="08">The team</Kicker>
        <h2 data-split>Three student researchers and one supervisor</h2>
        <p className="lede" data-reveal>
          All laboratory work on this project is carried out by the student team under supervision.
          Where an experiment was run by our supervisor rather than by us, we label it as such —
          on this page, in our report, and in our Innovation Brief.
        </p>
        <div className="bento bento-team">
          {people.map(([ini, name, role]) => (
            <Card key={name} className="person" data-reveal>
              <div className="avatar" aria-hidden="true">{ini}</div>
              <h3>{name}</h3>
              <p className="role">Student researcher</p>
              <p>{role}</p>
            </Card>
          ))}
          <Card className="supervisor" data-reveal>
            <h3>Dongju An, Ph.D. &nbsp;—&nbsp; Supervisor</h3>
            <p>
              IRISEDU STEM Research. Supervises the laboratory sessions and ran the preliminary GST-MT2A
              induction, purification and copper-capture experiments reported above, which are attributed
              to the supervisor wherever they appear.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ BRAND */
export function Brand() {
  const sw = [
    ['Copper', '#B06A32'], ['Bright', '#D98C4A'], ['Patina', '#1C6B64'], ['Ink', '#1A1512'], ['Paper', '#FAF5F0'],
  ]
  return (
    <section className="scene" id="brand" data-scene="brand">
      <div className="wrap">
        <Kicker n="09">Brand</Kicker>
        <h2 data-split>How we look, and how we talk</h2>
        <div className="grid2">
          <div data-reveal>
            <h3>The mark</h3>
            <p>
              An open ring closing on a copper centre: the recovery cycle that does not quite close yet,
              and the metal it is built around. The gap in the ring is deliberate — it is the two
              measurements we still owe. On screen it turns, slowly, because the cycle is the product.
            </p>
            <div className="brand-mark">
              <Logo size={84} label="CUPRION logo mark" />
              <div>
                <div className="brand-name">CUPRION</div>
                <div className="muted">Recovering copper from the water that throws it away</div>
              </div>
            </div>

            <h3>Colour</h3>
            <p>
              Copper for the metal, patina green for what it becomes when it is left to corrode in a
              waste stream, and a near-black ink ground so that the copper and patina read the way
              they do under a lab lamp. Warm paper stays in the palette for printed material, where
              a page full of gel photographs should still read as a document.
            </p>
            <div className="swatches">
              {sw.map(([n, c]) => (
                <div className="sw" key={n}><i style={{ background: c }} /><b>{n}</b><span>{c}</span></div>
              ))}
            </div>
          </div>
          <div data-reveal>
            <h3>Voice</h3>
            <p>
              Plain, specific, and willing to say what we do not know. We write numbers with their
              sources attached and we never round a measurement into a marketing claim. When a result
              came from our supervisor rather than from us, the sentence says so.
            </p>
            <p>
              We assume our reader is a plant engineer who has been pitched before. So we lead with the
              cost line that changes, not with the biology that is interesting to us.
            </p>
            <h3 className="gap-sm">Design rules we hold to</h3>
            <p>
              One idea per section, and the heading states it as a sentence rather than naming a topic.
              Every figure carries a caption that says who produced the data and when. The page is
              told as a sequence of scenes, and the recovery cycle — the one process that actually
              moves — is the scene everything else leads up to. Every scene can be read without the
              motion: the Read mode switch at the top lays the whole page out as one plain document,
              Pause motion stops anything that moves on its own, and visitors who ask their system
              for reduced motion get native scrolling and a one-tap switch to Read mode. Nothing here is estimated; where a figure is a
              range, the range is shown.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ SOURCES */
export function Sources() {
  return (
    <section className="scene" id="sources" data-scene="sources">
      <div className="wrap">
        <Kicker n="10">Sources &amp; disclosure</Kicker>
        <h2 data-split>Every number on this page is traceable</h2>

        <div className="notice" data-reveal>
          <p><strong>Use of AI tools.</strong> An AI assistant (Anthropic Claude) was used to help
            structure and draft the English text of this website and to write its HTML, CSS, animations,
            the background shader, the 3D recovery-cycle scene and the two figures drawn in code,
            working from our own project report and data. All scientific
            content, experimental results, measurements and market figures originate from our own
            laboratory work and from the cited sources below; no scientific claim or number was produced
            by an AI tool. The team reviewed and edited all generated text.</p>
          <p><strong>AI-generated images.</strong> Four images on this page were generated with OpenAI's
            image model (via Codex) from prompts written for this site: the hero background, the
            circuit-board band, the resin-bead illustration in <em>The science</em>, and the prototype
            render in <em>Innovation model</em>. They are illustrations only. They are not photographs of
            our samples, not photographs of a built prototype, and not structural models of MT2A. No
            experimental data is shown in any generated image — Figures 1 and 2 are drawn in code
            from our own report and data sheet.</p>
          <p><strong>3D scene.</strong> The animated bead in <em>Innovation model</em> is a schematic
            drawn in code to show the order of the four steps. It is not a molecular model, and the
            number, size and position of strands and ions in it are not data.</p>
        </div>

        <div className="grid2 gap-top">
          <div data-reveal>
            <h3>Science</h3>
            <ol className="src">
              <li>Sutherland D.E.K. &amp; Stillman M.J. The pathways and domain specificity of Cu(I)
                binding to human metallothionein 1A. <em>Metallomics</em> 12 (2020) 1951.</li>
              <li>Presta A. &amp; Stillman M.J. The bioinorganic chemistry of mammalian metallothioneins.
                <em> Chemical Reviews</em> (2021).</li>
              <li>Ion mobility mass spectrometry of copper–metallothionein-2A.
                <em> Analyst</em> 148 (2023) 546.</li>
              <li>Room-temperature phosphorescence of Cu(I)–MT1A. <em>Metallomics</em> (2022).</li>
              <li>Kao W.C. <em>et al.</em> Localization effect on the metal biosorption capability of
                recombinant mammalian and fish metallothioneins in <em>Escherichia coli</em>.
                <em> Biotechnology Progress</em> (2006).</li>
              <li>Design and functional assessment of novel metallothionein in bacteria for cadmium and
                copper bioremediation. <em>Environmental Science and Pollution Research</em> (2026).</li>
            </ol>
          </div>
          <div data-reveal>
            <h3>Market, competition &amp; competition rules</h3>
            <ol className="src" start="7">
              <li>Global E-waste Monitor 2024. ITU and UNITAR, March 2024.</li>
              <li>LME Week: copper supply struggles to keep pace with electrification demand.
                S&amp;P Global Commodity Insights, 20 October 2026.</li>
              <li>IEA Global Critical Minerals Outlook 2026.</li>
              <li>Selective recovery of copper from copper tailings and wastewater using
                bis-picolylamine chelating resins. <em>Scientific Reports</em> (2024).</li>
              <li>Kim, Jang &amp; Kim. Cementation of copper from COF etchant.
                <em> Resources Recycling</em> (2021).</li>
              <li>Economic evaluation of recycled waste acid and alkali in the Banwol–Sihwa
                eco-industrial park. <em>Resources Processing</em>.</li>
              <li>Verified Market Research, chelating ion-exchange resin market, 2023 base;
                Spherical Insights, chelating ion-exchange resin market, 2024 base.</li>
              <li>Conrad Challenge 2026–2027 Student Guide. Space Center Houston, August 2026.</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-big" aria-hidden="true">CUPRION</div>
        <p><strong>CUPRION</strong> &nbsp;·&nbsp; Recombinant Human Metallothionein Protein-Mediated Copper Recovery System</p>
        <p>Conrad Challenge 2026–2027 team website &nbsp;·&nbsp; IRISEDU STEM Research, Republic of Korea</p>
        <p>
          Last updated 8 December 2026. This page is kept out of search engine indexes and is intended
          to be opened by judges via the link submitted to Award Force.{' '}
          <a href="classic/">Plain HTML version</a>.
        </p>
      </div>
    </footer>
  )
}
