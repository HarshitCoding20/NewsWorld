import './App.css';
import React, { Component } from 'react'
import Navbar from './Component/Navbar';
import News from './Component/News';
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route, Navigate } from 'react-router-dom';

export default class App extends Component {
  pageSize = 6;
  constructor(props) {
    super(props);
    this.state = {
      darkMode: false
    };
  }

  toggleDarkMode = () => {
    this.setState({ darkMode: !this.state.darkMode });
  }

  componentDidUpdate() {
    document.documentElement.setAttribute(
      "data-bs-theme",
      this.state.darkMode ? "dark" : "light"
    );
  }

  render() {
    return (
      <BrowserRouter>
      <div>
        <Navbar darkMode={this.state.darkMode} toggleDarkMode={this.toggleDarkMode} />
        
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route exact path="/home" element={<News key="general" darkMode={this.state.darkMode} pageSize={this.pageSize} country='us' category='general'/>}></Route>
          <Route exact path="/business" element={<News key="business" darkMode={this.state.darkMode} pageSize={this.pageSize} country='us' category='business'/>}></Route>
          <Route exact path="/entertainment" element={<News key="entertainment" darkMode={this.state.darkMode} pageSize={this.pageSize} country='us' category='entertainment'/>}></Route>
          <Route exact path="/health" element={<News key="health" darkMode={this.state.darkMode} pageSize={this.pageSize} country='us' category='health'/>}></Route>
          <Route exact path="/science" element={<News key="science" darkMode={this.state.darkMode} pageSize={this.pageSize} country='us' category='science'/>}></Route>
          <Route exact path="/sports" element={<News key="sports" darkMode={this.state.darkMode} pageSize={this.pageSize} country='us' category='sports'/>}></Route>
          <Route exact path="/technology" element={<News key="technology" darkMode={this.state.darkMode} pageSize={this.pageSize} country='us' category='technology'/>}></Route>
        </Routes>
      </div>
      </BrowserRouter>
    )
  }
}