import React from 'react';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <div className="home-page__hero">
        <h1 className="home-page__title">Welcome to Wuzzuf Jobs</h1>
        <p className="home-page__subtitle">Find your dream job here!</p>

        <div className="home-page__actions">
          <Link to="/jobs" className="btn btn--primary btn--lg">
            Browse All Jobs
          </Link>
        </div>
      </div>
    </div>
  );
};