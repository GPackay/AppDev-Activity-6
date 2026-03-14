import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import './App.css';

interface Person {
  name: string
  birthday: string
  gender: string
  address: string
}


export default function App() {
  const [people, setPeople] = useState<Person[]>([])

  const [form, setForm] = useState<Person>({ name: '', birthday: '', gender: '', address: '' });

  const [editingIndex, setEditingIndex] = useState<number | null>(null)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => { setForm({ ...form, [e.target.name as keyof Person]: e.target.value }) }
  
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (editingIndex !== null) {
      const updated = [...people];
      updated[editingIndex] = form;
      setPeople(updated);
      setEditingIndex(null);
    } else {
      setPeople([...people, form]);
    }
    setForm({ name: '', birthday: '', gender: '', address: '' });
  }

  const handleEdit = (i: number) => {
    setForm(people[i]);
    setEditingIndex(i);
  }

  const handleDelete = (i: number) => {
    setPeople((currentPeople) => currentPeople.filter((_, index) => index !== i));
    setEditingIndex((currentIndex) => {
      if (currentIndex === null) return null;
      if (currentIndex === i) return null;
      if (currentIndex > i) return currentIndex - 1;
      return currentIndex;
    });
  }

  return (
    <>
      <h1>Activity 5</h1>
      <h2>Please input your details</h2>

      <form onSubmit={handleSubmit}>
        <p>
          <label>Name </label>
          <input name='name' value={form.name} onChange={handleChange} />
        </p>

        <p>
          <label>Birthday </label>
          <input type='date' name='birthday' value={form.birthday} onChange={handleChange} />
        </p>

        <p>
          <label>Gender </label>
          <input name='gender' value={form.gender} onChange={handleChange} />
        </p>

        <p>
          <label>Address </label>
          <input name='address' value={form.address} onChange={handleChange} />
        </p>

        <button type='submit'>{editingIndex !== null ? 'Update' : 'Add'} Person</button>
      </form>

      <ul>
        {people.map((p, i) => (
          <li key={i} className={editingIndex === i ? 'active' : ''}>
            <p><strong>{p.name}</strong></p>
            <p>Birthday: {p.birthday}</p>
            <p>Gender: {p.gender}</p>
            <p>Address: {p.address}</p>
            <button onClick={() => handleEdit(i)}>Edit</button>
            <button onClick={() => handleDelete(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}