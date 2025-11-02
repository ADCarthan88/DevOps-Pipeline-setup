import React, { useState, useEffect } from 'react';
import { taskService } from '../services/taskService';
import { Task } from '../types';

const Tasks: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending' as const,
    priority: 'medium' as const
  });

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const response = await taskService.getTasks();
      setTasks(response.tasks);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask._id, formData);
      } else {
        await taskService.createTask(formData);
      }
      setFormData({ title: '', description: '', status: 'pending', priority: 'medium' });
      setShowForm(false);
      setEditingTask(null);
      loadTasks();
    } catch (error) {
      console.error('Failed to save task:', error);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(id);
        loadTasks();
      } catch (error) {
        console.error('Failed to delete task:', error);
      }
    }
  };

  return (
    <div>
      <div className=\"flex justify-between items-center mb-6\">
        <h1 className=\"text-3xl font-bold text-gray-900\">Tasks</h1>
        <button
          onClick={() => setShowForm(true)}
          className=\"btn-primary\"
        >
          Add Task
        </button>
      </div>

      {showForm && (
        <div className=\"card mb-6\">
          <h2 className=\"text-xl font-semibold mb-4\">
            {editingTask ? 'Edit Task' : 'Create New Task'}
          </h2>
          <form onSubmit={handleSubmit} className=\"space-y-4\">
            <div>
              <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                Title
              </label>
              <input
                type=\"text\"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className=\"input-field\"
                required
              />
            </div>
            <div>
              <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className=\"input-field\"
                rows={3}
              />
            </div>
            <div className=\"grid md:grid-cols-2 gap-4\">
              <div>
                <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className=\"input-field\"
                >
                  <option value=\"pending\">Pending</option>
                  <option value=\"in-progress\">In Progress</option>
                  <option value=\"completed\">Completed</option>
                </select>
              </div>
              <div>
                <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                  className=\"input-field\"
                >
                  <option value=\"low\">Low</option>
                  <option value=\"medium\">Medium</option>
                  <option value=\"high\">High</option>
                </select>
              </div>
            </div>
            <div className=\"flex space-x-2\">
              <button type=\"submit\" className=\"btn-primary\">
                {editingTask ? 'Update' : 'Create'} Task
              </button>
              <button
                type=\"button\"
                onClick={() => {
                  setShowForm(false);
                  setEditingTask(null);
                  setFormData({ title: '', description: '', status: 'pending', priority: 'medium' });
                }}
                className=\"btn-secondary\"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className=\"space-y-4\">
        {tasks.map((task) => (
          <div key={task._id} className=\"card\">
            <div className=\"flex justify-between items-start\">
              <div className=\"flex-1\">
                <h3 className=\"text-lg font-semibold mb-2\">{task.title}</h3>
                {task.description && (
                  <p className=\"text-gray-600 mb-3\">{task.description}</p>
                )}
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
              <div className=\"flex space-x-2 ml-4\">
                <button
                  onClick={() => handleEdit(task)}
                  className=\"text-blue-600 hover:text-blue-800\"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(task._id)}
                  className=\"text-red-600 hover:text-red-800\"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {tasks.length === 0 && (
          <div className=\"text-center py-12\">
            <p className=\"text-gray-500 text-lg\">No tasks yet.</p>
            <button
              onClick={() => setShowForm(true)}
              className=\"btn-primary mt-4\"
            >
              Create Your First Task
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tasks;