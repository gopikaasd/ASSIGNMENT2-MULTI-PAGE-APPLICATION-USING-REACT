import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

//User Data
const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    city: "America",
    phone: '1-770-736-8031'
  },

  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    city: "England",
    phone: '010-692-6593'
  },
  {
    id: 3,
    name: 'Peter Jones',
    email: 'peter@example.com',
    city: "Thailand",
    phone: '724-857-6047'
  },
  {
    id: 4,
    name: 'David Morrison',
    email: 'david@example.com',
    city: "Canada",
    phone: '014-848-3964'
  },
  {
    id: 5,
    name: 'Kevin Ryan',
    email: 'kevin@example.com',
    city: "Portugal",
    phone: '024-648-3804'
  },
  {
    id: 6,
    name: 'Don Romer',
    email: 'donromer@example.com',
    city: "India",
    phone: '(775)976-6794'
  },
  {
    id: 7,
    name: 'Derek Powell',
    email: 'derek@example.com',
    city: "Srilanka",
    phone: '586-493-6943'
  },
  {
    id: 8,
    name: 'Miriam Snyder',
    email: 'miriam@example.com',
    city: "South Africa",
    phone: '210-067-6132'
  },
  {
    id: 9,
    name: 'William Hopkins',
    email: 'william@example.com',
    city: "Germany",
    phone: '1-477-935-8478'
  },
  {
    id: 10,
    name: 'Jimmie Klein',
    email: 'jimmie@example.com',
    city: "New Zealand",
    phone: '(254)954-1289'
  },
  {
    id: 11,
    name: 'Kate Hale',
    email: 'katehale@example.com',
    city: "Brazil",
    phone: '493-170-9623'
  },
  {
    id: 12,
    name: 'David Russel ',
    email: 'davirussel@example.com',
    city: "Argentina",
    phone: '1-463-123-4447'
  }
];

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find(u => u.id === parseInt(id));

  if (!user) {
    return (


      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center" >
          <h2 className="text-2xl font-bold text-red-700 mb-4"> User Not Found.</h2>
          <p className="text-red-600 mb-6">The user you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/users')}
            className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            ← Back to Users
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate('/users')}
        className="mb-6 text-blue-600 hover:text-blue-800 font-medium flex items-center transition-colors"
      >
        ← Back to Users
      </button>

      <div className="max-w-4xl mx-auto px-4 py-8  bg-blue-900">
        <div className="bg-white rounded-lg shadow border border-gray-200 p-8">

          <div className="flex items-center gap-6 pb-6 border-b border-gray-200">
            <div className="w-20 h-20 bg-linear-to-br from-blue-900 rounded-full flex items-center justify-center text-black font-bold text-2xl">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <p className=" text-gray-500 text-lg font-medium"><span className="mr-1">✉️</span>Email Address</p>
              <p className="text-gray-900 mt-1 font-bold">{user.email}</p>
            </div>

            <div>
              <p className="text-lg text-gray-500 font-medium"><span className="mr-1">📱</span>Mobile</p>
              <p className="text-gray-900 mt-1 font-bold">{user.phone}</p>
            </div>

            <div>
              <p className="text-lg text-gray-500 font-medium"><span className="mr-1">📍</span>Location</p>
              <p className="text-gray-900 mt-1 font-bold">{user.city}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default UserDetail;