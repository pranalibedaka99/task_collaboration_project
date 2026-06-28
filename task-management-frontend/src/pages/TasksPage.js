import React from 'react';
import TaskList from '../components/tasks/TaskList';
import Layout from '../components/layout/Layout';

const TasksPage = () => {
  return (
    <Layout>
      <TaskList />
    </Layout>
  );
};

export default TasksPage;