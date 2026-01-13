import{Hero, PopularProducts, SuperQuality, Services, SpicialOffres, CusomerReviews, Subscribe, Footer} from './sections';
import Nav from './components/Nav';
const App =() => (
  <main className="relative">
    <Nav />
  <section className="xl:padding-l wide:padding-r padding-b">
    <Hero />
  </section>
  <section className="padding">
    <PopularProducts />
  </section>
  <section className="padding">
    <SuperQuality />
  </section>
  <section className="padding-x">
    <Services />
  </section>
  <section className="padding">
    <SpicialOffres />
  </section>
  <section className="bg-pale-blue padding">
    <CusomerReviews />
  </section>
  <section className="padding-x sm:py-32 py-16 w-full">
    <Subscribe />
  </section>
  <section className="bg-black padding-x padding-t pd-8">
    <Footer />
  </section>
  </main>
);
export default App;