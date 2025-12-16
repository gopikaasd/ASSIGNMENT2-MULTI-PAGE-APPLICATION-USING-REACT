import React from 'react';
import { Link } from 'react-router-dom';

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

const Users = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Users List</h1>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <Link
            key={user.id}
            to={`/users/${user.id}`}
            className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-xl hover:border-blue-400 transition-all transform hover:-translate-y-1"
          >
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-linear-to-br from-blue-800 rounded-full flex items-center justify-center text-black font-bold text-lg">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
            
              </div>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <p className="text-sm text-gray-600 flex items-center mb-2">
                <span className="mr-2">✉️</span>
                {user.email}
              </p>
              <p className="text-sm text-gray-600 flex items-center">
                <span className="mr-2">📍</span>
                {user.city}
              </p>
            </div>
            <div className="mt-4 text-blue-600 font-medium text-sm">
              View Profile →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Users;