import { useId, useState } from "react"

const linkClass =
  "text-white underline decoration-white/40 underline-offset-4 transition-colors hover:text-white/70"

const linkProps = {
  target: "_blank",
  rel: "noreferrer",
}

export default function Bibliografia() {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <footer className="border-t border-white/15 px-6 py-10 text-sm text-white/70">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex items-center gap-3 text-left text-base font-semibold text-white/90"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 text-white/60 transition-transform duration-700 ease-in-out ${
              open ? "rotate-90" : ""
            }`}
          >
            <path d="m9 6 6 6-6 6" />
          </svg>
          <span>Bibliografía y fuentes del proyecto</span>
        </button>

        <div
          id={panelId}
          aria-hidden={!open}
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-[800ms] ease-in-out ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="grid gap-8 pt-8 md:grid-cols-2">
          <section>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50">
              Referencias científicas: río Kok y vegetación acuática
            </h2>
            <ol className="list-decimal space-y-4 pl-5">
              <li>
                Idei, T., Maneeanakekul, S. &amp; Jacobsen, N. (2022).{" "}
                <em>
                  Stories from the Mekong, part 3. Cryptocoryne (Araceae)
                  habitats in the Kok River, Chiang Rai Province, Northern
                  Thailand.
                </em>{" "}
                Aroideana, 45(1), 281–295.{" "}
                <a
                  className={linkClass}
                  href="https://researchprofiles.ku.dk/en/publications/stories-from-the-mekong-part-3-icryptocoryne-iaraceae-habitats-in/"
                  {...linkProps}
                >
                  Universidad de Copenhague
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://www.cryptocoryneworld.org/Document%20service_files/ALD%20albida.pdf"
                  {...linkProps}
                >
                  PDF original
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="http://www.aroid.org/aroideana/"
                  {...linkProps}
                >
                  revista Aroideana
                </a>
                .
              </li>
              <li>
                Pichitkul, P. (2014).{" "}
                <em>
                  Aquatic Plants in Chiang Rai (พรรณไม้น้ำในจังหวัดเชียงราย).
                </em>{" "}
                Proceedings of the 52nd Kasetsart University Annual Conference.{" "}
                <a
                  className={linkClass}
                  href="https://www.academia.edu/9835915/Aquatic_plants_in_Chiang_Rai_%E0%B8%9E%E0%B8%A3%E0%B8%A3%E0%B8%93%E0%B9%84%E0%B8%A1_%E0%B9%89%E0%B8%B3%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B1%E0%B8%87%E0%B8%AB%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2"
                  {...linkProps}
                >
                  Publicación en Academia.edu
                </a>
                .
              </li>
              <li>
                Ito, Y. &amp; Barfod, A. S. (2014).{" "}
                <em>
                  An updated checklist of aquatic plants of Myanmar and
                  Thailand.
                </em>{" "}
                Biodiversity Data Journal, 2, e1019. DOI: 10.3897/BDJ.2.e1019.{" "}
                <a
                  className={linkClass}
                  href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3964724/"
                  {...linkProps}
                >
                  Artículo en PubMed Central
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://www.sciencedirect.com/science/article/pii/S1314283614000578"
                  {...linkProps}
                >
                  página de la editorial
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://doi.org/10.3897/BDJ.2.e1019"
                  {...linkProps}
                >
                  DOI
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://zenodo.org/records/574307"
                  {...linkProps}
                >
                  PDF en Zenodo
                </a>
                .
              </li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50">
              Bases de datos botánicas y taxonomía de las plantas
            </h2>
            <ol className="list-decimal space-y-4 pl-5" start={4}>
              <li>
                Royal Botanic Gardens, Kew.{" "}
                <em>Plants of the World Online (POWO).</em>{" "}
                <a
                  className={linkClass}
                  href="https://powo.science.kew.org/"
                  {...linkProps}
                >
                  Portal general
                </a>
                .
              </li>
              <li>
                Royal Botanic Gardens, Kew.{" "}
                <em>
                  Cryptocoryne crispatula var. albida (R.Parker) N.Jacobsen,
                  Maneean. &amp; T.Idei.
                </em>{" "}
                <a
                  className={linkClass}
                  href="https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77301596-1"
                  {...linkProps}
                >
                  Ficha taxonómica
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77301596-1/general-information"
                  {...linkProps}
                >
                  información adicional
                </a>
                .
              </li>
              <li>
                Royal Botanic Gardens, Kew.{" "}
                <em>Hygrophila corymbosa (Blume) Lindau.</em>{" "}
                <a
                  className={linkClass}
                  href="https://powo.science.kew.org/taxon/49671-1"
                  {...linkProps}
                >
                  Ficha taxonómica
                </a>
                .
              </li>
              <li>
                Royal Botanic Gardens, Kew.{" "}
                <em>Centella asiatica (L.) Urb.</em>{" "}
                <a
                  className={linkClass}
                  href="https://powo.science.kew.org/taxon/1197718-2"
                  {...linkProps}
                >
                  Ficha taxonómica
                </a>
                .
              </li>
              <li>
                Royal Botanic Gardens, Kew. <em>Salvinia cucullata</em> Bory.{" "}
                <a
                  className={linkClass}
                  href="https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:17219830-1"
                  {...linkProps}
                >
                  Ficha taxonómica
                </a>
                .
              </li>
              <li>
                Royal Botanic Gardens, Edinburgh.{" "}
                <em>Ferns of Thailand, Laos and Cambodia – Salvinia cucullata.</em>{" "}
                <a
                  className={linkClass}
                  href="https://websites.rbge.org.uk/thaiferns/factsheets/index.php?q=Salvinia_cucullata.xml"
                  {...linkProps}
                >
                  Ficha botánica
                </a>
                .
              </li>
              <li>
                Royal Botanic Gardens, Kew.{" "}
                <em>Nymphoides hydrophyllum (Lour.) Kuntze.</em>{" "}
                <a
                  className={linkClass}
                  href="https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:370200-1"
                  {...linkProps}
                >
                  Ficha taxonómica
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:370200-1/general-information"
                  {...linkProps}
                >
                  información adicional
                </a>
                .
              </li>
              <li>
                Royal Botanic Gardens, Kew.{" "}
                <em>Nymphoides indica (L.) Kuntze.</em>{" "}
                <a
                  className={linkClass}
                  href="https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:1182548-2"
                  {...linkProps}
                >
                  Ficha taxonómica
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:1182548-2/general-information"
                  {...linkProps}
                >
                  información adicional
                </a>
                .
              </li>
              <li>
                International Plant Names Index (IPNI).{" "}
                <em>Hygrophila corymbosa</em> y <em>Nomaphila siamensis.</em>{" "}
                <a
                  className={linkClass}
                  href="https://www.ipni.org/"
                  {...linkProps}
                >
                  Portal general
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://www.ipni.org/?q=Hygrophila%20corymbosa"
                  {...linkProps}
                >
                  búsqueda de Hygrophila corymbosa
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://www.ipni.org/?q=Nomaphila%20siamensis"
                  {...linkProps}
                >
                  búsqueda de Nomaphila siamensis
                </a>
                .
              </li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50">
              Bibliografía sobre los peces
            </h2>
            <ol className="list-decimal space-y-4 pl-5" start={13}>
              <li>
                Ramos, A., Gonçalves, D. &amp; Vasconcelos, R. O. (2025).{" "}
                <em>
                  Exploring freshwater soundscapes of tropical marshland
                  habitats in Southeast Asia: insights into auditory sensory
                  adaptation of wild Siamese fighting fish Betta splendens.
                </em>{" "}
                PeerJ, 13, e18491. DOI: 10.7717/peerj.18491.{" "}
                <a
                  className={linkClass}
                  href="https://pubmed.ncbi.nlm.nih.gov/39822971/"
                  {...linkProps}
                >
                  Artículo en PubMed
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11737339/"
                  {...linkProps}
                >
                  texto completo en PubMed Central
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://doi.org/10.7717/peerj.18491"
                  {...linkProps}
                >
                  DOI
                </a>
                .
              </li>
              <li>
                California Academy of Sciences.{" "}
                <em>
                  Eschmeyer&apos;s Catalog of Fishes – Boraras urophthalmoides
                  (Kottelat, 1991).
                </em>{" "}
                <a
                  className={linkClass}
                  href="https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=58957"
                  {...linkProps}
                >
                  Ficha de la especie y catálogo
                </a>
                .
              </li>
              <li>
                Rainboth, W. J. (1996).{" "}
                <em>Fishes of the Cambodian Mekong.</em> FAO Species
                Identification Field Guide for Fishery Purposes. Food and
                Agriculture Organization of the United Nations.{" "}
                <a
                  className={linkClass}
                  href="https://www.fao.org/4/v8731e/v8731e.htm"
                  {...linkProps}
                >
                  Libro completo en la FAO
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://agris.fao.org/search/en/providers/122535/records/65de110763b8185d9ca6e891"
                  {...linkProps}
                >
                  registro bibliográfico FAO AGRIS
                </a>
                .
              </li>
              <li>
                Kottelat, M. (1991).{" "}
                <em>
                  Notes on the taxonomy of some Southeast Asian cyprinid fishes,
                  with descriptions of new taxa.
                </em>{" "}
                Ichthyological Exploration of Freshwaters, 2(2).{" "}
                <a
                  className={linkClass}
                  href="https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=58957"
                  {...linkProps}
                >
                  Referencia en Eschmeyer&apos;s Catalog of Fishes
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://pfeil-verlag.de/?product=ichthyological-exploration-of-freshwaters-uebersicht"
                  {...linkProps}
                >
                  archivo bibliográfico de la revista
                </a>
                .
              </li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50">
              Documentación geográfica, cultural y etnográfica
            </h2>
            <ol className="list-decimal space-y-4 pl-5" start={17}>
              <li>
                Huai Chomphu Subdistrict Administrative Organization (องค์การ
                บริหารส่วนตำบลห้วยชมภู).{" "}
                <em>
                  รายงานผลการส่งเสริมการท่องเที่ยวภายในตำบลห้วยชมภู
                  หมู่บ้านปางขอน (การท่องเที่ยวโดยชุมชน Community-Based
                  Tourism).
                </em>{" "}
                <a
                  className={linkClass}
                  href="https://www.huaychompu.go.th/filesAttach/download/1562299611.pdf"
                  {...linkProps}
                >
                  Documento institucional en PDF
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://www.huaychompu.go.th/"
                  {...linkProps}
                >
                  Portal oficial
                </a>
                .
              </li>
              <li>
                Huai Chomphu Subdistrict Administrative Organization.{" "}
                <em>ข้อมูลพื้นฐานตำบลห้วยชมภู</em> (información general del
                subdistrito de Huai Chomphu).{" "}
                <a
                  className={linkClass}
                  href="https://www.huaychompu.go.th/"
                  {...linkProps}
                >
                  Portal oficial
                </a>
                .
              </li>
              <li>
                Tourism Authority of Thailand (TAT).{" "}
                <em>Chiang Rai – información turística y cultural de la provincia.</em>{" "}
                <a
                  className={linkClass}
                  href="https://www.tourismthailand.org/Destinations/Provinces/chiang-rai/102"
                  {...linkProps}
                >
                  Página oficial de Chiang Rai
                </a>
                .
              </li>
              <li>
                Tourism Authority of Thailand (TAT). <em>Northern Thailand.</em>{" "}
                <a
                  className={linkClass}
                  href="https://www.tourismthailand.org/Destinations/North/1"
                  {...linkProps}
                >
                  Página oficial de la región norte
                </a>
                ;{" "}
                <a
                  className={linkClass}
                  href="https://www.tourismthailand.org/Destinations"
                  {...linkProps}
                >
                  portal general de destinos
                </a>
                .
              </li>
            </ol>
          </section>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
