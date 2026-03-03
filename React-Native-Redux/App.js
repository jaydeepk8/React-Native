import React from 'react';
import { Provider } from 'react-redux';
import store from './components/store'
import Counter from './components/counter';

const App = () => {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
};

export default App;
