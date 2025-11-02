import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { taskService } from '../services/taskService';
import { Task } from '../types';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0
  });

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const response = await taskService.getTasks();
      setTasks(response.tasks);
      
      const taskStats = response.tasks.reduce((acc, task) => {
        acc.total++;
        if (task.status === 'pending') acc.pending++;
        else if (task.status === 'in-progress') acc.inProgress++;
        else if (task.status === 'completed') acc.completed++;
        return acc;
      }, { total: 0, pending: 0, inProgress: 0, completed: 0 });
      
      setStats(taskStats);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    }
  };

  return (
    <div>
      <div className=\"mb-8\">
        <h1 className=\"text-3xl font-bold text-gray-900 mb-2\">
          Welcome back, {user?.username}!
        </h1>
        <p className=\"text-gray-600\">Here's an overview of your tasks and activities.</p>
      </div>

      <div className=\"grid md:grid-cols-4 gap-6 mb-8\">
        <div className=\"card bg-blue-50 border-blue-200\">
          <h3 className=\"text-lg font-semibold text-blue-800 mb-2\">Total Tasks</h3>
          <p className=\"text-3xl font-bold text-blue-600\">{stats.total}</p>
        </div>
        <div className=\"card bg-yellow-50 border-yellow-200\">
          <h3 className=\"text-lg font-semibold text-yellow-800 mb-2\">Pending</h3>
          <p className=\"text-3xl font-bold text-yellow-600\">{stats.pending}</p>
        </div>
        <div className=\"card bg-purple-50 border-purple-200\">
          <h3 className=\"text-lg font-semibold text-purple-800 mb-2\">In Progress</h3>
          <p className=\"text-3xl font-bold text-purple-600\">{stats.inProgress}</p>
        </div>
        <div className=\"card bg-green-50 border-green-200\">
          <h3 className=\"text-lg font-semibold text-green-800 mb-2\">Completed</h3>
          <p className=\"text-3xl font-bold text-green-600\">{stats.completed}</p>
        </div>
      </div>

      <div className=\"card\">
        <h2 className=\"text-xl font-semibold mb-4\">Recent Tasks</h2>
        {tasks.length > 0 ? (
          <div className=\"space-y-3\">
            {tasks.slice(0, 5).map((task) => (
              <div key={task._id} className=\"flex items-center justify-between p-3 bg-gray-50 rounded-lg\">
                <div>
                  <h3 className=\"font-medium\">{task.title}</h3>
                  <p className=\"text-sm text-gray-600\">{task.description}</p>
                </div>
                <div className=\"flex items-center space-x-2\">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    task.status === 'completed' ? 'bg-green-100 text-green-800' :
                    task.status === 'in-progress' ? 'bg-purple-100 text-purple-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {task.status}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    task.priority === 'high' ? 'bg-red-100 text-red-800' :
                    task.priority === 'medium' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className=\"text-gray-500 text-center py-8\">No tasks yet. Create your first task!</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;