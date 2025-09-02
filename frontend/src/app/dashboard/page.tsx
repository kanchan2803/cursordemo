'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import formService from '../../services/formService';
import PrivateRoute from '../../components/PrivateRoute';
import Link from 'next/link';

const DashboardPage = () => {
  const [prompt, setPrompt] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [forms, setForms] = useState([]);
  const router = useRouter();

  useEffect(() => {
    formService.getForms().then(setForms);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newForm = await formService.generateForm(prompt, title, description);
      router.push(`/form/${newForm._id}`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <PrivateRoute>
      <div>
        <h1>Dashboard</h1>
        <h2>Create New Form</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="description">Description</label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="prompt">Prompt</label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>
          <button type="submit">Generate Form</button>
        </form>
        <h2>My Forms</h2>
        {forms.map((form: any) => (
          <div key={form._id}>
            <h3>{form.title}</h3>
            <p>{form.description}</p>
            <Link href={`/form/${form._id}`}>View Form</Link>
            <Link href={`/form/${form._id}/submissions`}>View Submissions</Link>
          </div>
        ))}
      </div>
    </PrivateRoute>
  );
};

export default DashboardPage;
