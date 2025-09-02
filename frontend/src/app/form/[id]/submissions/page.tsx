'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import formService from '../../../../services/formService';
import PrivateRoute from '../../../../components/PrivateRoute';

const SubmissionsPage = () => {
  const [submissions, setSubmissions] = useState([]);
  const params = useParams();
  const id = params.id as string;

  useEffect(() => {
    if (id) {
      formService.getSubmissions(id).then(setSubmissions);
    }
  }, [id]);

  if (!submissions.length) {
    return (
      <PrivateRoute>
        <div>
          <h1>Submissions</h1>
          <p>No submissions yet.</p>
        </div>
      </PrivateRoute>
    );
  }

  const headers = Object.keys(submissions[0].data);

  return (
    <PrivateRoute>
      <div>
        <h1>Submissions</h1>
        <table>
          <thead>
            <tr>
              {headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {submissions.map((submission: any) => (
              <tr key={submission._id}>
                {headers.map((header) => (
                  <td key={header}>{submission.data[header]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PrivateRoute>
  );
};

export default SubmissionsPage;
