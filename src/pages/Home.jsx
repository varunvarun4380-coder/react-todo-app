
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const loadTasks = () => {
      const saved = localStorage.getItem("taskflow_tasks");
      setTasks(saved ? JSON.parse(saved) : []);
    };

    loadTasks();

    window.addEventListener("storage", loadTasks);
    return () => window.removeEventListener("storage", loadTasks);
  }, []);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const progress = total
    ? Math.round((completed / total) * 100)
    : 0;

  return (
    <div className="tf-content">

      <section className="tf-welcome">
        <div className="tf-welcome-text">
          <span className="tf-eyebrow">YOUR PERSONAL WORKSPACE</span>
          <h1>Make today <br /> count, Varun. <span>✦</span></h1>
          <p>
            Plan smarter, stay focused and turn your
            everyday goals into achievements.
          </p>

          <Link to="/tasks" className="tf-primary-btn">
            Manage My Tasks →
          </Link>
        </div>

        <div className="tf-hero-art">
          <div className="tf-orbit">✦</div>
          <div className="tf-hero-icon">✓</div>
          <div className="tf-floating-card">
            <span>YOUR PROGRESS</span>
            <strong>{progress}%</strong>
            <div className="tf-mini-track">
              <div style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </section>

      <div className="tf-section-heading">
        <div>
          <span className="tf-eyebrow">AT A GLANCE</span>
          <h2>Your productivity</h2>
        </div>
        <Link to="/tasks">View all tasks →</Link>
      </div>

      <section className="tf-stats">

        <div className="tf-stat-card blue">
          <div className="tf-stat-icon">▣</div>
          <span>Total Tasks</span>
          <h2>{total}</h2>
          <small>Tasks in your workspace</small>
        </div>

        <div className="tf-stat-card green">
          <div className="tf-stat-icon">✓</div>
          <span>Completed</span>
          <h2>{completed}</h2>
          <small>Successfully finished</small>
        </div>

        <div className="tf-stat-card purple">
          <div className="tf-stat-icon">◷</div>
          <span>Pending</span>
          <h2>{pending}</h2>
          <small>Waiting for your attention</small>
        </div>
      </section>

      <section className="tf-bottom-grid">

        <div className="tf-panel">
          <div className="tf-panel-heading">
            <h3>Recent Tasks</h3>
            <Link to="/tasks">See all</Link>
          </div>

          {tasks.length === 0 ? (
            <div className="tf-empty">
              <div>✦</div>
              <h3>Your journey starts here!</h3>
              <p>Create your first task and start being productive.</p>
              <Link to="/tasks" className="tf-primary-btn">
                + Create Task
              </Link>
            </div>
          ) : (
            tasks.slice(-4).reverse().map(item => (
              <div className="tf-recent-task" key={item.id}>
                <span className={item.completed ? "tf-check done" : "tf-check"}>
                  {item.completed ? "✓" : ""}
                </span>
                <div>
                  <strong className={item.completed ? "tf-strike" : ""}>
                    {item.name}
                  </strong>
                  <small>{item.priority} Priority</small>
                </div>
                <span className={item.completed ? "tf-status done" : "tf-status"}>
                  {item.completed ? "Done" : "Pending"}
                </span>
              </div>
            ))
          )}
        </div>

        <div className="tf-panel tf-progress-panel">
          <span className="tf-eyebrow">YOUR ACHIEVEMENT</span>
          <h3>Keep moving forward!</h3>
          <div className="tf-big-progress">{progress}%</div>
          <p>of your tasks completed</p>
          <div className="tf-progress-track">
            <div style={{ width: `${progress}%` }} />
          </div>
          <div className="tf-progress-info">
            <span>{completed} completed</span>
            <span>{total} total</span>
          </div>
          <Link to="/tasks" className="tf-secondary-btn">
            Continue Working →
          </Link>
        </div>

      </section>
    </div>
  );
}

export default Home;
