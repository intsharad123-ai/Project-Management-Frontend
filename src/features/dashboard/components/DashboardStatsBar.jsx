import {
  FaChartPie,
  FaCheckCircle,
  FaClock,
  FaLayerGroup,
  FaSpinner,
  FaTasks,
} from 'react-icons/fa';

/* ─── Skeleton card shown while loading ─────────────────────── */
const SkeletonCard = () => (
  <div className="dashboard-stat-card dashboard-stat-skeleton" aria-hidden="true">
    <div className="skeleton-icon" />
    <div className="skeleton-body">
      <div className="skeleton-num" />
      <div className="skeleton-label" />
    </div>
  </div>
);

/* ─── Animated counter number ──────────────────────────────── */
const Num = ({ value }) => (
  <span className="dashboard-stat-num">{value ?? 0}</span>
);

/* ─── Individual stat card ─────────────────────────────────── */
const StatCard = ({ icon: Icon, label, value, accent, sublabel }) => (
  <div className={`dashboard-stat-card dashboard-stat-card--${accent}`}>
    <div className={`dashboard-stat-icon dashboard-stat-icon--${accent}`}>
      <Icon />
    </div>
    <div className="dashboard-stat-body">
      <Num value={value} />
      <p className="dashboard-stat-label">{label}</p>
      {sublabel && <p className="dashboard-stat-sublabel">{sublabel}</p>}
    </div>
  </div>
);

/* ─── Completion progress bar ──────────────────────────────── */
const CompletionBar = ({ rate }) => (
  <div className="dashboard-progress-wrap">
    <div className="dashboard-progress-header">
      <span className="dashboard-progress-label">
        <FaChartPie className="dashboard-progress-icon" />
        Completion Rate
      </span>
      <span className="dashboard-progress-pct">{rate ?? 0}%</span>
    </div>
    <div className="dashboard-progress-track" role="progressbar"
         aria-valuenow={rate ?? 0} aria-valuemin={0} aria-valuemax={100}>
      <div
        className="dashboard-progress-fill"
        style={{ width: `${Math.min(rate ?? 0, 100)}%` }}
      />
    </div>
    <div className="dashboard-progress-legend">
      <span className="legend-dot legend-dot--completed" />
      <span className="legend-text">Completed</span>
      <span className="legend-dot legend-dot--pending" />
      <span className="legend-text">Pending</span>
    </div>
  </div>
);

/**
 * DashboardStatsBar
 * ─────────────────────────────────────────────────────────────
 * Renders a premium task-statistics banner using live data from
 * GET /api/dashboard/stats.
 *
 * Props:
 *   stats   — the `data` object returned by the API (or null)
 *   loading — show skeleton cards while fetching
 *   error   — non-null string shows a subtle inline error
 */
export const DashboardStatsBar = ({ stats, loading, error }) => {
  /* ── Loading skeleton ─────────────────────────────────── */
  if (loading) {
    return (
      <section className="dashboard-stats-bar" aria-label="Dashboard statistics loading">
        <div className="dashboard-stats-grid">
          {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </section>
    );
  }

  /* ── Error state ──────────────────────────────────────── */
  if (error) {
    return (
      <section className="dashboard-stats-bar" aria-label="Dashboard statistics">
        <p className="dashboard-stats-error">
          <FaSpinner className="spin" /> Unable to load statistics
        </p>
      </section>
    );
  }

  /* ── No data yet ──────────────────────────────────────── */
  if (!stats) return null;

  const {
    totalProjects   = 0,
    totalTasks      = 0,
    completedTasks  = 0,
    pendingTasks    = 0,
    completionRate  = 0,
    tasksByStatus   = {},
  } = stats;

  return (
    <section className="dashboard-stats-bar" aria-label="Dashboard statistics">
      {/* ── Stat cards row ─────────────────────────────── */}
      <div className="dashboard-stats-grid">
        <StatCard
          icon={FaLayerGroup}
          label="Total Projects"
          value={totalProjects}
          accent="indigo"
        />
        <StatCard
          icon={FaTasks}
          label="Total Tasks"
          value={totalTasks}
          accent="purple"
        />
        <StatCard
          icon={FaCheckCircle}
          label="Completed"
          value={completedTasks}
          accent="emerald"
          sublabel={`${completionRate}% done`}
        />
        <StatCard
          icon={FaClock}
          label="Pending"
          value={pendingTasks}
          accent="amber"
          sublabel={[
            tasksByStatus['To Do']       ? `${tasksByStatus['To Do']} to do`        : '',
            tasksByStatus['In Progress'] ? `${tasksByStatus['In Progress']} active`  : '',
          ].filter(Boolean).join(' · ') || null}
        />
      </div>

      {/* ── Completion progress bar ────────────────────── */}
      {totalTasks > 0 && <CompletionBar rate={completionRate} />}
    </section>
  );
};
