import React, { Component } from 'react';
import Exercise1 from './component/Exercise1';
import Exercise2 from './component/Exercise2';
import Exercise3 from './component/Exercise3';
import Exercise4 from './component/Exercise4';
import Exercise7 from './component/Exercise7';
import ListPost from './component/bai6/ListPost';

export default class App extends Component {
  render() {
    return (
      <>
          <Exercise1 />
          <Exercise2 />
          <Exercise3 />
          <Exercise4 />
          <Exercise7 />
          <ListPost />
      </>
    );
  }
}