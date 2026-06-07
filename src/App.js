const React = require('react');
const { TeamBoard } = require('./TeamBoard');

function App() {
  return React.createElement('div', null,
    React.createElement(TeamBoard)
  );
}

module.exports = { App };
