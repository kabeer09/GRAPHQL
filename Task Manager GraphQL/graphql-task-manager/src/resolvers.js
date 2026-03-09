let tasks = [];

const resolvers = {
  Query: {
    tasks: () => tasks,
    task: (_, { id }) => tasks.find(t => t.id == id),
  },
  Mutation: {
    createTask: (_, { title }) => {
      const task = { id: tasks.length + 1, title, completed: false };
      tasks.push(task);
      return task;
    },
    updateTask: (_, { id, title, completed }) => {
      const task = tasks.find(t => t.id == id);
      if (!task) return null;
      if (title !== undefined) task.title = title;
      if (completed !== undefined) task.completed = completed;
      return task;
    },
    deleteTask: (_, { id }) => {
      const index = tasks.findIndex(t => t.id == id);
      if (index === -1) return false;
      tasks.splice(index, 1);
      return true;
    },
  },
};

module.exports = resolvers;