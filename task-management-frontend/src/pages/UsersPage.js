import React from 'react';
import UserList from '../components/users/UserList';
import Layout from '../components/layout/Layout';
import ProtectedRoute from '../components/common/ProtectedRoute';

const UsersPage = () => {
  return (
    <ProtectedRoute requireAdmin>
      <Layout>
        <UserList />
      </Layout>
    </ProtectedRoute>
  );
};

export default UsersPage;