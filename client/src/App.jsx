
import { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api/applications';

const STATUSES = [
  'applied',
  'assessment',
  'interview',
  'offer',
  'rejected',
];

const EMPTY = {
  company: '',
  role: '',
  status: 'applied',
  deadline: '',
  notes: '',
};

async function request(url, method = 'GET', body) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadJobs() {
      try {
        setLoading(true);
        setError('');

        const params = new URLSearchParams({ search, status });
        const data = await request(`${API}?${params}`);

        if (!ignore) setJobs(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadJobs();

    return () => {
      ignore = true;
    };
  }, [search, status, version]);

  const change = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const reset = () => {
    setForm(EMPTY);
    setEditId(null);
  };

  async function run(action) {
    try {
      setSaving(true);
      setError('');

      await action();
      setVersion((previous) => previous + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const submit = (event) => {
    event.preventDefault();

    if (!form.company.trim() || !form.role.trim()) {
      setError('Company and role are required.');
      return;
    }

    run(async () => {
      const payload = {
        ...form,
        company: form.company.trim(),
        role: form.role.trim(),
        notes: form.notes.trim(),
        deadline: form.deadline || undefined,
      };

      await request(
        editId ? `${API}/${editId}` : API,
        editId ? 'PUT' : 'POST',
        payload
      );

      reset();
    });
  };

  const edit = (job) => {
    setEditId(job._id);

    setForm({
      company: job.company,
      role: job.role,
      status: job.status,
      deadline: job.deadline ? job.deadline.slice(0, 10) : '',
      notes: job.notes || '',
    });

    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = (id) => {
    if (!window.confirm('Are you sure you want to delete this application?')) {
      return;
    }

    run(async () => {
      await request(`${API}/${id}`, 'DELETE');

      if (id === editId) reset();
    });
  };

  return (
    <main className="container">
      <header>
        <h1>Job Application Tracker</h1>
        <p>Track your job applications in one place.</p>
      </header>

      {error && (
        <div className="error" role="alert">
          {error}
        </div>
      )}

      <section>
        <h2>{editId ? 'Edit Application' : 'Add New Application'}</h2>

        <form onSubmit={submit}>
          <input
            name="company"
            placeholder="Company name"
            value={form.company}
            onChange={change}
            required
          />

          <input
            name="role"
            placeholder="Job role"
            value={form.role}
            onChange={change}
            required
          />

          <select name="status" value={form.status} onChange={change}>
            {STATUSES.map((item) => (
              <option key={item} value={item}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </option>
            ))}
          </select>

          <label>
            Application deadline
            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={change}
            />
          </label>

          <textarea
            name="notes"
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={change}
            maxLength={500}
            rows={3}
          />

          <div className="form-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? 'Saving...'
                : editId
                  ? 'Update Application'
                  : 'Add Application'}
            </button>

            {editId && (
              <button
                type="button"
                className="secondary"
                onClick={reset}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section>
        <h2>Your Applications</h2>

        <div className="filters">
          <input
            placeholder="Search by company"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All statuses</option>

            {STATUSES.map((item) => (
              <option key={item} value={item}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <p>Loading applications...</p>
        ) : jobs.length === 0 ? (
          <p>No applications found. Add your first application.</p>
        ) : (
          <ul className="job-list">
            {jobs.map((job) => (
              <li key={job._id} className="job-card">
                <div className="job-details">
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>

                  <span className={`status ${job.status}`}>
                    {job.status}
                  </span>

                  {job.deadline && (
                    <p>Deadline: {job.deadline.slice(0, 10)}</p>
                  )}

                  {job.notes && <p>{job.notes}</p>}
                </div>

                <div className="job-actions">
                  <button onClick={() => edit(job)}>Edit</button>

                  <button
                    className="danger"
                    onClick={() => remove(job._id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
