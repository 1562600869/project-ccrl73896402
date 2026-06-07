const React = require('react');
const { useState, useEffect } = React;
const { fetchTeamTasks } = require('./fetchTeamTasks');

// BUG: The original code used `setState({ ...state, tasks, error })` inside the
// useEffect callback. Because `state` is captured by closure at mount time, it
// always equals the initial value `{ loading: true, ... }`. The spread therefore
// re-applies `loading: true` on every update, causing the permanent "Loading..."
// screen.
//
// FIX: Use the functional updater form `setState(prev => ...)` so we spread the
// *current* state, and explicitly set `loading: false` when the fetch completes.

function TeamBoard() {
  const [state, setState] = useState({ loading: true, tasks: [], error: null });

  useEffect(() => {
    let cancelled = false;

    fetchTeamTasks().then(({ tasks, error }) => {
      if (!cancelled) {
        setState(prev => ({ ...prev, tasks, error, loading: false }));
      }
    });

    return () => { cancelled = true; };
  }, []);

  if (state.error) {
    return React.createElement('div', { className: 'error' }, 'Error: ' + state.error);
  }

  if (state.loading) {
    return React.createElement('div', null, 'Loading...');
  }

  if (state.tasks.length === 0) {
    return React.createElement('div', { className: 'team-board' },
      React.createElement('h1', null, 'Team Tasks'),
      React.createElement('p', null, 'No tasks found.')
    );
  }

  return React.createElement('div', { className: 'team-board' },
    React.createElement('h1', null, 'Team Tasks'),
    React.createElement('ul', null,
      state.tasks.map(function (task, i) {
        return React.createElement('li', { key: task.id || i },
          task.title || task.name || JSON.stringify(task)
        );
      })
    )
  );
}

module.exports = { TeamBoard };
