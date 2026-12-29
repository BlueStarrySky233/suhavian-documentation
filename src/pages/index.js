import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const guides = [
  {title: '发音与拼写', description: '认识苏哈维语的字母、大小写和词形输出规则。', to: '/docs/orthography'},
  {title: '动词与词形', description: '认识时态、体、语态和动名词。', to: '/docs/verbs'},
  {title: '句法与从句', description: '查阅语序、疑问句、后置词和从句。', to: '/docs/grammar'},
];

export default function Home() {
  return (
    <Layout description="苏哈维语的发音、词形与句法。">
      <header className={clsx('hero hero--primary', styles.heroBanner)}>
        <div className="container">
          <Heading as="h1" className="hero__title">苏哈维语文档</Heading>
          <p className="hero__subtitle">Suhavian 发音、词形与句法</p>
          <div className={styles.buttons}>
            <Link className="button button--secondary button--lg" to="/docs/intro">
              开始阅读
            </Link>
          </div>
        </div>
      </header>
      <main className="container padding-vert--lg">
        <div className="row">
          {guides.map(guide => (
            <section className="col col--4 margin-bottom--md" key={guide.to}>
              <Heading as="h2"><Link to={guide.to}>{guide.title}</Link></Heading>
              <p>{guide.description}</p>
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
