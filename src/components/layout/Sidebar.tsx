import React from 'react';
import Link from 'next/link';

const Sidebar = () => {
  return (
    <aside className="bg-gray-700 text-white w-64 min-h-screen p-4">
      <nav>
        <ul>
          <li className="mb-2">
            <Link href="/" className="hover:text-gray-300">
              Dashboard
            </Link>
          </li>
          <li className="mb-2">
            <Link href="/risk-identification" className="hover:text-gray-300">
              Risk Identification
            </Link>
          </li>
          <li className="mb-2">
            <Link href="/risk-assessment" className="hover:text-gray-300">
              Risk Assessment
            </Link>
          </li>
          <li className="mb-2">
            <Link href="/risk-mitigation" className="hover:text-gray-300">
              Risk Mitigation
            </Link>
          </li>
          <li className="mb-2">
            <Link href="/reporting" className="hover:text-gray-300">
              Reporting
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
