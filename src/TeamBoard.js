const React = require('react');
const { useState, useEffect } = React;
const { fetchTeamTasks } = require('./fetchTeamTasks');

// BUG (original code):
// setState used spread of the stale closure `state`, so the loading field
// from the initial render was always spread back in, keeping loading: true forever.
//
//   const [state, setState] = useState({ loading: true, tasks: [], error: null });
//   useEffect(() => {
//     fetchTeamTasks().then(({ tasks, error }) => {
//       setState({ ...state, tasks, error });  // <-- `state` is stale closure (loading: true)
//     });
//   }, []);
//
// FIX: Use functional updater so we always spread the *current* state,
// and explicitly set loading: false.

function TeamBoard() {
  const [state, setState] = useState({ loading: true, tasks: [], error: null });

  useEffect(() => {
    fetchTeamTasks().then(({ tasks, error }) => {
      setState(prev => ({ ...prev, tasks, error, loading: false }));
    });
  }, []);

  if (state.error) {
    return React.createElement('div', { className: 'error' }, 'Error: ' + state.error);
  }

  if (state.loading) {
    return React.createElement('div', null, 'Loading...');
  }

  return React.createElement('div', { className: 'team-board' },
    React.createElement('h1', null, 'Team Tasks'),
    React.createElement('ul', null,
      state.tasks.map((task, i) =>
        React.createElement('li', { key: task.id || i }, task.title || task.name || JSON.stringify(task))
      )
    )
  );
}

module.exports = { TeamBoard };
