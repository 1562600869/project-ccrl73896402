// Simulates backend API call
async function fetchTeamTasks() {
  const response = await fetch('/api/team/tasks');
  const data = await response.json();
  return { tasks: data.tasks || [], error: null };
}

module.exports = { fetchTeamTasks };
