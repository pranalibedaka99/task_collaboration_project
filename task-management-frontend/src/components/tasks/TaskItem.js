import React, { useState } from 'react';
import { tasksAPI } from '../../api/tasks';
import LoadingSpinner from '../common/LoadingSpinner';
import Alert from '../common/Alert';
import TaskForm from './TaskForm';
import { useAuth } from '../../contexts/AuthContext';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showEdit, setShowEdit] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const { isAdmin, isManager, user } = useAuth();

  const priorityColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800'
  };

  const statusColors = {
    pending: 'bg-gray-100 text-gray-800',
    in_progress: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800'
  };

  const handleStatusChange = async (newStatus) => {
    try {
      setLoading(true);
      const updatedTask = await tasksAPI.updateTask(task.uid, { status: newStatus });
      onUpdate(updatedTask);
    } catch (err) {
      // Handle validation errors from FastAPI
      const errorData = err.response?.data;
      let errorMessage = 'Failed to update task status';

      if (errorData) {
        if (errorData.detail) {
          errorMessage = errorData.detail;
        } else if (Array.isArray(errorData.detail)) {
          // Handle Pydantic validation errors
          errorMessage = errorData.detail.map(e => e.msg).join(', ');
        } else if (typeof errorData === 'object') {
          // Handle other error formats
          errorMessage = JSON.stringify(errorData);
        }
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDelete = async () => {
    try {
      setLoading(true);
      console.log('Deleting task with ID:', task.uid);
      console.log('Task object:', task);

      const result = await tasksAPI.deleteTask(task.uid);
      console.log('Delete result:', result);

      onDelete(task.uid);
    } catch (err) {
      console.error('Full delete error:', err);
      console.error('Error response:', err.response?.data);
      console.error('Error config:', err.config);

      const errorData = err.response?.data;
      let errorMessage = 'Failed to delete task';

      if (errorData) {
        if (errorData.detail) {
          // Handle FastAPI validation errors
          if (Array.isArray(errorData.detail)) {
            errorMessage = errorData.detail.map(e => {
              if (typeof e === 'object' && e.msg) {
                return e.msg;
              }
              return String(e);
            }).join(', ');
          } else {
            errorMessage = String(errorData.detail);
          }
        } else if (errorData.message) {
          errorMessage = errorData.message;
        } else {
          errorMessage = JSON.stringify(errorData);
        }
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleTaskUpdated = (updatedTask) => {
    onUpdate(updatedTask);
    setShowEdit(false);
  };

  const isAssignedToMe = task.assigned_to === user?.uid;
  const canEdit = isManager() || isAssignedToMe;
  const canDelete = isAdmin();

  return (
    <>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      {showEdit ? (
        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <TaskForm
            task={task}
            onSuccess={handleTaskUpdated}
            onCancel={() => setShowEdit(false)}
          />
        </div>
      ) : (
        <div className="border rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${priorityColors[task.priority] || 'bg-gray-100 text-gray-800'}`}>
                  {task.priority}
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[task.status] || 'bg-gray-100 text-gray-800'}`}>
                  {task.status ? task.status.replace('_', ' ') : 'Unknown'}
                </span>
              </div>

              <p className="text-gray-600 mb-3">{task.description}</p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                {task.due_date && (
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Due: {new Date(task.due_date).toLocaleDateString()}
                  </div>
                )}
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Created by: {task.created_by ? task.created_by.substring(0, 8) + '...' : 'Unknown'}
                </div>
                {task.assigned_to && (
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    Assigned to: {task.assigned_to ? task.assigned_to.substring(0, 8) + '...' : 'Unknown'}
                  </div>
                )}
              </div>
            </div>

            <div className="flex space-x-2 ml-4">
              {canEdit && (
                <button
                  onClick={() => setShowEdit(true)}
                  disabled={loading}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-md disabled:opacity-50"
                  title="Edit Task"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              )}

              {canDelete && (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  disabled={loading}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-md disabled:opacity-50"
                  title="Delete Task"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Status Actions */}
          {isAssignedToMe && task.status !== 'completed' && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Update Status:</span>
                <div className="flex space-x-2">
                  {['pending', 'in_progress', 'completed'].map(status => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(status)}
                      disabled={loading || task.status === status}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${task.status === status
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {status.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Delete Task</h3>
            <p className="text-gray-600 mb-6">Are you sure you want to delete this task? This action cannot be undone.</p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 disabled:opacity-50"
              >
                {loading ? <LoadingSpinner size="sm" /> : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskItem;