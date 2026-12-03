function success(message, data = null, extra = {}) {
  return { success: true, message, data, ...extra };
}

function failure(message, errors = []) {
  return { success: false, message, errors };
}

module.exports = { success, failure };
