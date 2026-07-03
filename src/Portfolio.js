import React, { Component } from 'react';
import { projects } from './projects';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';
import './App.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);

    // Состояние: активный фильтр и полный список проектов
    this.state = {
      activeFilter: 'All',
      projects, // массив с id
    };

    this.handleFilterSelect = this.handleFilterSelect.bind(this);
  }

  handleFilterSelect(filter) {
    this.setState({ activeFilter: filter });
  }

  getFilters() {
    const { projects } = this.state;
    const categories = projects.map(p => p.category);
    const unique = ['All', ...new Set(categories)];
    return unique;
  }

  render() {
    const { activeFilter, projects } = this.state;
    const filters = this.getFilters();

    // Фильтруем проекты
    const filteredProjects = activeFilter === 'All'
      ? projects
      : projects.filter(p => p.category === activeFilter);

    return (
      <div className="portfolio">
        <Toolbar
          filters={filters}
          selected={activeFilter}
          onSelectFilter={this.handleFilterSelect}
        />
        <ProjectList projects={filteredProjects} />
      </div>
    );
  }
}

export default Portfolio;