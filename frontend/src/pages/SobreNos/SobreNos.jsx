import React, { useEffect } from "react";
import styles from "./index.module.css";
import Header from "../../components/Header";

function HeadsetIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="M4 13v-2a8 8 0 0 1 16 0v2M6.5 18H6a2 2 0 0 1-2-2v-3h2.5v5Zm11 0H18a2 2 0 0 0 2-2v-3h-2.5v5ZM16 20c-1 .65-2.36 1-4 1"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function FingerprintIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="M7.2 8.6A6.1 6.1 0 0 1 18 12.5c0 4.4-1.3 7.1-1.3 7.1M5 12.5C5 8.4 8.1 5 12 5c1 0 2 .23 2.85.65M8 13c0-2.4 1.75-4.3 4-4.3s4 1.9 4 4.3c0 3.25-.8 6.1-1.35 7.2M10.6 20.4c.72-2.15 1.1-4.5 1.1-7.25M8.35 16.7c-.15 1.05-.43 2.12-.82 3.1"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="m8.5 8-4 4 4 4m7-8 4 4-4 4m-1.5-11-4 14"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

const areas = [
  {
    number: "01",
    title: "Suporte Técnico",
    description:
      "Atendimento estruturado para resolver demandas com agilidade e eficiência.",
    detail: [
      "Suporte escalonado para garantir a melhor resolução dos problemas dos usuários."],
    icon: HeadsetIcon,
    color: "green",
  },
  {
    number: "02",
    title: "Controle de Acesso Biométrico",
    description:
      "Gestão segura do acesso de pessoas e organizações internas ao prédio.",
    detail: [
      "Cadastros, consultas, relatórios e acompanhamento legal dos acessos."],
    icon: FingerprintIcon,
    color: "orange",
  },
  {
    number: "03",
    title: "Desenvolvimento de Soluções",
    description:
      "Ferramentas que simplificam os administrativos e operacionais.",
    detail: [
      "Aplicações pensadas para as necessidades reais da Secretaria."],
    icon: CodeIcon,
    color: "blue",
  },
];

export default function SobreNos() {

   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className={styles.page}>
              <Header />
      
      <section className={styles.hero}>
        <div className={styles.heroCircle} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.brand}>
            
          </div>

          <div className={styles.heroGrid}>
            <div>
              {/* <p className={styles.eyebrow}>
                <span />
                Sobre nós
              </p> */}
              <h1 className={styles.title}>
                GILOG
                <span>Gerência de Informática & logística</span>
              </h1>
              <p className={styles.introduction}>
                Otimizamos processos internos e oferecemos suporte tecnológico
                para que a Secretaria trabalhe de forma mais segura, simples e
                eficiente.
              </p>
            </div>

            <aside className={styles.leadership}>
              <span className={styles.leadershipDot} />
              <p className={styles.manager}>
                Wenceslau
                <br />
                Abtbol Filho
              </p>
              <p className={styles.role}>Gerente de setor</p>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.areas}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.areasLabel}>Nossa atuação</p>
              <h2>
                Três eixos.
                <br />
                Um só propósito.
              </h2>
            </div>
          </div>

          <div className={styles.cards}>
            {areas.map((area) => {
              const Icon = area.icon;

              return (
                <article className={styles.card} key={area.number}>
                  <div className={styles.cardTop}>
                    <div
                      className={`${styles.icon} ${styles[area.color]}`}
                    >
                      <Icon />
                    </div>
                    <span className={styles.number}>{area.number}</span>
                  </div>

                  <div className={styles.cardHeading}>
                    <p>{area.eyebrow}</p>
                    <h3>{area.title}</h3>
                  </div>

                  <div className={styles.cardContent}>
                    <p className={styles.description}>{area.description}</p>
                    <ul className={styles.detailList}>
                      {area.detail.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.commitment}>
        <div className={styles.commitmentCircle} aria-hidden="true" />
        <div className={`${styles.container} ${styles.commitmentGrid}`}>
          <div className={styles.commitmentLabel}>
            <span className={styles.arrow}>
              <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                <path
                  d="M6 12h12m-5-5 5 5-5 5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                />
              </svg>
            </span>
            <p>Nosso compromisso</p>
          </div>

          <div>
            <blockquote>
              “Trabalhamos conectados e com foco na{" "}
              <em>inovação</em> para que a tecnologia seja sempre a melhor
              aliada do nosso dia a dia.”
            </blockquote>
            <div className={styles.signature}>
              <span />
              <p>Equipe GILOG</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

