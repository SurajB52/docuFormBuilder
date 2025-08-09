'use client';

import useSWR from 'swr';
import Link from 'next/link';

type Doc = { id: string; title: string };

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function DocList() {
  const { data, mutate } = useSWR<Doc[]>('/api/docs', fetcher);

  async function createDoc() {
    const res = await fetch('/api/docs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Untitled', slug: `doc-${Date.now()}` }),
    });
    if (res.ok) mutate();
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Documents</h3>
        <button className="btn" onClick={createDoc}>New</button>
      </div>
      <ul className="space-y-1">
        {data?.map((d) => (
          <li key={d.id}>
            <Link className="hover:underline" href={`/docs/${d.id}`}>{d.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}


