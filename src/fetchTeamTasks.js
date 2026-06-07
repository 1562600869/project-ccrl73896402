async function fetchTeamTasks() {
  try {
    const response = await fetch('/api/team/tasks');
    if (!response.ok) {
      return { tasks: [], error: `Server error: ${response.status}` };
    }
    const data = await response.json();
    return { tasks: Array.isArray(data.tasks) ? data.tasks : [], error: null };
  } catch (err) {
    return { tasks: [], error: err.message || 'Failed to fetch tasks' };
  }
}

module.exports = { fetchTeamTasks };
