import DocList from './components/DocList';

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_340px] w-full min-h-screen">
      <aside className="border-r p-4"><DocList /></aside>
      <section className="p-4">
        <div className="text-gray-600 text-sm">Open a document from the left to start editing.</div>
      </section>
      <aside className="border-l p-4">Fields & Properties</aside>
    </div>
  );
}
