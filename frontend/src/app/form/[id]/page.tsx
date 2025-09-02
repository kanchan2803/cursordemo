'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import formService from '../../../services/formService';

const FormPage = () => {
  const [form, setForm] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});
  const params = useParams();
  const id = params.id as string;

  useEffect(() => {
    if (id) {
      formService.getForm(id).then(setForm);
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'file') {
      const files = (e.target as HTMLInputElement).files;
      if (files) {
        setFormData({ ...formData, [name]: files[0] });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await formService.submitForm(id, formData);
      alert('Form submitted successfully!');
    } catch (error) {
      console.error(error);
      alert('Failed to submit form.');
    }
  };

  if (!form) {
    return <p>Loading...</p>;
  }

  const schema = JSON.parse(form.jsonSchema);

  return (
    <div>
      <h1>{form.title}</h1>
      <p>{form.description}</p>
      <form onSubmit={handleSubmit}>
        {Object.keys(schema).map((key) => {
          const field = schema[key];
          return (
            <div key={key}>
              <label htmlFor={key}>{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea id={key} name={key} onChange={handleChange} />
              ) : field.type === 'select' ? (
                <select id={key} name={key} onChange={handleChange}>
                  {field.options.map((option: string) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  id={key}
                  name={key}
                  onChange={handleChange}
                />
              )}
            </div>
          );
        })}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormPage;
