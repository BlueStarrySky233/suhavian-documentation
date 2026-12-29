import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const chapterGroups = [
  {
    title: '语音与词形',
    chapters: [
      ['01', '音系与正字法', '/docs/orthography'],
      ['02', '名词与所有格', '/docs/nouns-and-numbers'],
      ['03', '形容词', '/docs/adjectives'],
      ['04', '动词（时态系统）', '/docs/verbs'],
    ],
  },
  {
    title: '句子与例句',
    chapters: [
      ['05', '语序与句法', '/docs/grammar'],
      ['06', '代词', '/docs/pronouns'],
      ['07', '数字系统', '/docs/numbers'],
      ['08', '疑问与否定', '/docs/questions-and-negation'],
      ['09', '完整例句', '/docs/examples'],
    ],
  },
  {
    title: '组合与修饰',
    chapters: [
      ['10', '后置词与连词', '/docs/postpositions-and-conjunctions'],
      ['11', '祈使句与存在句', '/docs/imperatives-and-existentials'],
      ['12', '复合词与派生', '/docs/compounding-and-derivation'],
      ['13', '关系从句与副词', '/docs/relatives-adverbs-comparison'],
    ],
  },
];

const quickLinks = [
  ['时态后缀', '/docs/verbs/tense-suffixes'],
  ['宾语从句', '/docs/grammar/object-clauses'],
  ['关系从句', '/docs/relatives-adverbs-comparison/relative-clauses'],
  ['后置词', '/docs/postpositions-and-conjunctions/postpositions'],
  ['疑问词', '/docs/questions-and-negation/question-words'],
  ['构数规则', '/docs/numbers/number-formation'],
];

const example = [
  {role: '主语', text: 'Kapojet', meaning: '男孩'},
  {role: '宾语', text: 'Abam datumaol', meaning: '冷水'},
  {role: '谓语', text: 'čučodaut', meaning: '喝'},
];

function Arrow() {
  return <span className={styles.arrow} aria-hidden="true">→</span>;
}

function SentenceExample() {
  return (
    <figure className={styles.specimen} aria-labelledby="specimen-title">
      <figcaption className={styles.specimenHeading} id="specimen-title">
        <span>一句苏哈维语</span>
        <Link to="/docs/grammar/postnominal-adjectives">看例句解析 <Arrow /></Link>
      </figcaption>
      <blockquote className={styles.specimenQuote}>
        <p lang="art-x-suhavian">Kapojet Abam datumaol čučodaut.</p>
      </blockquote>
      <p className={styles.specimenTranslation}>男孩喝冷水。</p>
      <dl className={styles.gloss}>
        {example.map(({role, text, meaning}) => (
          <div key={role}>
            <dt>{role}</dt>
            <dd lang="art-x-suhavian">{text}</dd>
            <dd className={styles.glossMeaning}>{meaning}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export default function Home() {
  return (
    <Layout title="苏哈维语语法手册" description="查阅苏哈维语的发音、词形、语序和例句。">
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className="container">
            <div className={styles.heroGrid}>
              <div>
                <p className={styles.languageName} lang="art-x-suhavian">Suxavihaupux</p>
                <Heading as="h1" className={styles.title}>
                  苏哈维语<span>语法手册</span>
                </Heading>
                <p className={styles.lead}>从字母和读音开始，查阅词形、语序与从句。每条规则都可以按章节定位。</p>
                <div className={styles.actions}>
                  <Link className={styles.primaryButton} to="/docs/intro">从入门读起 <Arrow /></Link>
                  <a className={styles.secondaryButton} href="#chapters">浏览章节 <span aria-hidden="true">↓</span></a>
                </div>
              </div>
              <SentenceExample />
            </div>
          </div>
        </header>

        <section className={styles.quickSection} aria-labelledby="quick-reference-title">
          <div className="container">
            <div className={styles.quickInner}>
              <Heading as="h2" className={styles.quickTitle} id="quick-reference-title">常用规则</Heading>
              <ul className={styles.quickLinks}>
                {quickLinks.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to}>{label} <Arrow /></Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.chapterSection} id="chapters" aria-labelledby="chapter-title">
          <div className="container">
            <div className={styles.sectionHeading}>
              <Heading as="h2" className={styles.sectionTitle} id="chapter-title">章节目录</Heading>
              <p>13 章 · 73 篇文章</p>
            </div>
            <div className={styles.chapterGrid}>
              {chapterGroups.map(({title, chapters}) => (
                <div className={styles.chapterGroup} key={title}>
                  <Heading as="h3">{title}</Heading>
                  <ol className={styles.chapterList} start={Number(chapters[0][0])}>
                    {chapters.map(([number, name, to]) => (
                      <li key={to}>
                        <Link to={to}>
                          <span className={styles.chapterNumber} aria-hidden="true">{number}</span>
                          <span className={styles.chapterName}>{name}</span>
                          <Arrow />
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
