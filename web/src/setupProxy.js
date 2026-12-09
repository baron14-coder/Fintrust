/**
 * Optional local-only proxy for classroom machines running the separate auth/api services.
 * Disabled unless FINTRUST_ENABLE_DEV_PROXY=1. Not used in production builds.
 */
module.exports = function setupProxy() {
  // Intentionally empty by default so published source cannot proxy to loopback services.
};
