import { Capacitor } from "@capacitor/core";
import { Preferences } from "@capacitor/preferences";
// Load App and Device dynamically on native platforms to avoid bundling in web builds
import axios from "axios";

// Lightweight user agent parser to enrich request headers for logging
const parseUserAgent = () => {
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const uaData =
    typeof navigator !== "undefined" ? navigator.userAgentData : undefined;

  const details = {
    deviceType: null,
    deviceVendor: null,
    deviceModel: null,
    os: null,
    osVersion: null,
    browser: null,
    browserVersion: null
  };

  // Device type (mobile vs desktop)
  if (uaData?.mobile === true) {
    details.deviceType = "mobile";
  } else if (ua) {
    details.deviceType = /Mobi|Android/i.test(ua) ? "mobile" : "desktop";
  }

  // OS and version
  const androidMatch = ua.match(/Android\s([\d_.]+)/i);
  const iosMatch = ua.match(/(iPhone|iPad|iPod|CPU) OS ([\d_]+)/i);
  const winMatch = ua.match(/Windows NT ([\d_.]+)/i);
  const macMatch = ua.match(/Mac OS X ([\d_.]+)/i);

  if (androidMatch) {
    details.os = "Android";
    details.osVersion = androidMatch[1]?.replace(/_/g, ".") || null;
  } else if (iosMatch) {
    details.os = "iOS";
    details.osVersion = iosMatch[2]?.replace(/_/g, ".") || null;
    details.deviceVendor = "Apple";
  } else if (winMatch) {
    details.os = "Windows";
    details.osVersion = winMatch[1] || null;
  } else if (macMatch) {
    details.os = "macOS";
    details.osVersion = macMatch[1]?.replace(/_/g, ".") || null;
    details.deviceVendor = "Apple";
  }

  // Browser and version
  const edgeMatch = ua.match(/Edg\/(\d+[\d.]*)/);
  const chromeMatch = ua.match(/Chrome\/(\d+[\d.]*)/);
  const firefoxMatch = ua.match(/Firefox\/(\d+[\d.]*)/);
  const safariMatch = !chromeMatch && ua.match(/Version\/(\d+[\d.]*)\sSafari/);

  if (edgeMatch) {
    details.browser = "Edge";
    details.browserVersion = edgeMatch[1];
  } else if (chromeMatch) {
    details.browser = "Chrome";
    details.browserVersion = chromeMatch[1];
  } else if (firefoxMatch) {
    details.browser = "Firefox";
    details.browserVersion = firefoxMatch[1];
  } else if (safariMatch) {
    details.browser = "Safari";
    details.browserVersion = safariMatch[1];
  }

  // Browser hints from userAgentData (Chromium-based only)
  if (!details.browser && uaData?.brands?.length) {
    const brand = uaData.brands[0];
    details.browser = brand?.brand || null;
    details.browserVersion = brand?.version || null;
  }

  return details;
};

// const API_BASE_URL = "https://career-portal-api.fasset.org.za/api/v1";
// const API_BASE_URL = "https://learner-portal-api-test.fasset.org.za/api/v1";
const API_BASE_URL = "http://localhost:8000/api/v1";

// let token = localStorage.getItem("token");

// const token = async () => {
//   if (Capacitor.isNativePlatform()) {
//     const { value } = await Preferences.get({ key: "token" });
//     return value;
//   } else {
//     return localStorage.getItem("token");
//   }
// };

const axiosInstance = axios.create({
  baseURL: API_BASE_URL
  // headers: {
  //   Authorization: `Bearer ${token()}`
  // }
});

axiosInstance.interceptors.request.use(async (config) => {
  const token = Capacitor.isNativePlatform()
    ? (await Preferences.get({ key: "token" }))?.value
    : localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Attach user agent when available so backend can log request info
  const userAgent =
    typeof navigator !== "undefined" ? navigator.userAgent : null;
  if (userAgent) {
    config.headers["user-agent"] = userAgent;
  }

  // Attach parsed UA/device details for backend logging
  const uaDetails = parseUserAgent();
  if (uaDetails.deviceType)
    config.headers["x-device-type"] = uaDetails.deviceType;
  if (uaDetails.deviceVendor)
    config.headers["x-device-vendor"] = uaDetails.deviceVendor;
  if (uaDetails.deviceModel)
    config.headers["x-device-model"] = uaDetails.deviceModel;
  if (uaDetails.os) config.headers["x-device-os"] = uaDetails.os;
  if (uaDetails.osVersion) config.headers["x-os-version"] = uaDetails.osVersion;
  if (uaDetails.browser) config.headers["x-device-browser"] = uaDetails.browser;
  if (uaDetails.browserVersion)
    config.headers["x-browser-version"] = uaDetails.browserVersion;

  // Add platform-specific headers
  const platform = Capacitor.getPlatform(); // 'web', 'ios', 'android'
  config.headers["x-platform"] = platform;

  // Timezone header (use Intl as a reliable fallback)
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) config.headers["x-timezone"] = tz;
  } catch (e) {
    // ignore
  }

  // Populate device id and app version using Capacitor plugins on native platforms,
  // falling back to localStorage and env variables on web.
  try {
    let deviceId = localStorage.getItem("device-id") || null;
    let appVersion = process.env.REACT_APP_VERSION || null;

    if (Capacitor.isNativePlatform && Capacitor.isNativePlatform()) {
      // dynamically import native plugins only at runtime on native platforms
      try {
        const deviceModule = await import("@capacitor/device");
        const Device = deviceModule?.Device || deviceModule?.default || deviceModule;
        if (Device && typeof Device.getId === "function") {
          try {
            const idInfo = await Device.getId();
            if (idInfo?.uuid) deviceId = idInfo.uuid;
          } catch (e) {
            // ignore
          }
        }
      } catch (e) {
        // ignore dynamic import failure
      }

      try {
        const appModule = await import("@capacitor/app");
        const App = appModule?.App || appModule?.default || appModule;
        if (App && typeof App.getInfo === "function") {
          try {
            const info = await App.getInfo();
            if (info?.version) appVersion = info.version;
          } catch (e) {
            // ignore
          }
        }
      } catch (e) {
        // ignore dynamic import failure
      }
    }

    if (!deviceId) {
      deviceId = `${platform}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      try {
        localStorage.setItem("device-id", deviceId);
      } catch (e) {
        // ignore
      }
    }

    if (deviceId) config.headers["x-device-id"] = deviceId;
    if (appVersion) config.headers["x-app-version"] = appVersion;
  } catch (e) {
    // best-effort; do not block requests
  }

  return config;
});

const ApiQueries = {
  registerUser: async (formData) => {
    const { data } = await axiosInstance.post(`/auth/register`, formData);

    return data;
  },

  registerEmployer: async (formData) => {
    const { data } = await axiosInstance.post(
      `/auth/registerEmployer`,
      formData
    );

    return data;
  },

  loginUser: async (formData) => {
    const { data } = await axiosInstance.post(`/auth/login`, {
      ...formData,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });

    return data;
  },

  verifyEmail: async (formData) => {
    const { data } = await axiosInstance.post(`/auth/verifyEmail`, formData);

    return data;
  },

  resendVerificationCode: async (formData) => {
    const { data } = await axiosInstance.post(
      `/auth/resendVerificationCode`,
      formData
    );

    return data;
  },

  logoutUser: async () => {
    const { data } = await axiosInstance(`/auth/logout`);

    return data?.resp;
  },

  deleteUser: async (id, password) => {
    const resp = await axiosInstance.put(
      `${API_BASE_URL}/auth/deleteUser/${id}`,
      { password }
    );

    return resp?.data;
  },

  userInfo: async () => {
    const resp = await axiosInstance.get(`/auth/isUserLoggedIn`);

    return resp?.data.user;
  },

  updateUserProfile: async (formData) => {
    const resp = await axiosInstance.put(`/auth/update-profile`, formData);

    return resp?.data;
  },

  sendResetPasswordEmail: async (formData) => {
    const resp = await axiosInstance.post(`/auth/forgotPassword`, formData);

    return resp?.data;
  },

  verifyResetToken: async (token) => {
    const resp = await axiosInstance.get(`/auth/verifyResetToken/${token}`);

    return resp?.data;
  },

  resetPasswordUser: async (formData) => {
    const resp = await axiosInstance.post(`/auth/resetPassword`, formData);

    return resp?.data;
  },

  editBasicInformation: async (formData) => {
    const resp = await axiosInstance.put(
      `/student/editBasicInformation/${formData.id}`,
      formData
    );

    return resp?.data;
  },

  addAddress: async (formData) => {
    const resp = await axiosInstance.post("/student/addAddress", formData);

    return resp?.data;
  },

  editAddress: async (formData) => {
    const resp = await axiosInstance.put(
      `/student/editAddress/${formData.id}`,
      formData
    );

    return resp?.data;
  },

  addBasicEducation: async (formData) => {
    const resp = await axiosInstance.post(
      "/student/addBasicEducation",
      formData
    );

    return resp?.data;
  },
  editBasicEducation: async (formData) => {
    const resp = await axiosInstance.put(
      `/student/editBasicEducation/${formData.educationId}`,
      formData
    );

    return resp?.data;
  },
  addTertiaryEducation: async (formData) => {
    const resp = await axiosInstance.post(
      `/student/addTertiaryEducation`,
      formData
    );

    return resp?.data;
  },

  editTertiaryEducation: async (formData) => {
    const resp = await axiosInstance.put(
      `/student/editTertiaryEducation/${formData.tertiaryEducationId}`,
      formData
    );

    return resp?.data;
  },

  deleteTertiaryEducation: async (id) => {
    const resp = await axiosInstance.delete(
      `/student/deleteTertiaryEducation/${id}`
    );

    return resp?.data;
  },

  addProfessionalSkill: async (formData) => {
    const resp = await axiosInstance.post(
      "/student/addProfessionalSkill",
      formData
    );

    return resp?.data;
  },

  deleteProfessionalSkill: async (id) => {
    const resp = await axiosInstance.delete(
      `/student/deleteProfessionalSkill/${id}`
    );

    return resp?.data;
  },

  addCertification: async (formData) => {
    const resp = await axiosInstance.post(
      `/student/addCertification`,
      formData
    );

    return resp?.data;
  },

  editCertification: async (formData) => {
    const resp = await axiosInstance.put(`/student/editCertificate/`, formData);

    return resp?.data;
  },

  deleteCertification: async (id) => {
    const resp = await axiosInstance.delete(`/student/deleteCertificate/${id}`);

    return resp?.data;
  },

  addDocument: async (formData) => {
    const resp = await axiosInstance.post(`/student/addDocument`, formData);

    return resp?.data;
  },

  deleteDocument: async (id) => {
    const resp = await axiosInstance.delete(`/student/deleteDocument/${id}`);

    return resp?.data;
  },

  getAllProgrammes: async (page = 1, limit = 16, search = "") => {
    const resp = await axiosInstance.get(
      `/programme?page=${page}&limit=${limit}&search=${encodeURIComponent(
        search
      )}`
    );
    return resp?.data;
  },

  createProgramme: async (programmeData) => {
    const resp = await axiosInstance.post(`/programme`, programmeData);
    return resp?.data;
  },

  updateProgramme: async (programmeId, programmeData) => {
    const resp = await axiosInstance.put(
      `/programme/${programmeId}`,
      programmeData
    );
    return resp?.data;
  },

  deleteProgramme: async (programmeId) => {
    const resp = await axiosInstance.delete(`/programme/${programmeId}`);
    return resp?.data;
  },

  // Admin funtions

  getStudentById: async (userId) => {
    const resp = await axiosInstance.get(`/student/getStudentById/${userId}`);
    return resp?.data?.student;
  },

  getAllStudents: async (page = 1, search = "") => {
    let url = `/student/getAllStudents?page=${page}`;
    if (search && search.trim()) {
      url += `&search=${encodeURIComponent(search.trim())}`;
    }
    const resp = await axiosInstance.get(url);
    return resp?.data;
  },

  exportLearners: async (search = "") => {
    let url = `/student/exportLearners`;
    if (search && search.trim()) {
      url += `?search=${encodeURIComponent(search.trim())}`;
    }
    const resp = await axiosInstance.get(url);
    return resp?.data;
  },

  // Admin: fetch audit logs with optional filters
  getAuditLogs: async (page = 1, limit = 10, params = {}) => {
    const qs = new URLSearchParams();
    qs.append("page", page);
    qs.append("limit", limit);
    // supported filters: userId, eventType, eventStatus, startDate, endDate, ipAddress, search
    if (params.search && params.search.trim())
      qs.append("search", params.search.trim());
    if (params.userId) qs.append("userId", params.userId);
    if (params.eventType) qs.append("eventType", params.eventType);
    if (params.eventStatus) qs.append("eventStatus", params.eventStatus);
    if (params.ipAddress) qs.append("ipAddress", params.ipAddress);
    if (params.startDate) qs.append("startDate", params.startDate);
    if (params.endDate) qs.append("endDate", params.endDate);

    const url = `/dashboard/audit-logs?${qs.toString()}`;
    const resp = await axiosInstance.get(url);
    return resp?.data;
  },

  // Admin: export audit logs (full dataset, supports same filters as getAuditLogs)
  exportAuditLogs: async (params = {}, onDownloadProgress) => {
    const qs = new URLSearchParams();
    // supported filters: userId, eventType, eventStatus, startDate, endDate, ipAddress, search
    if (params.search && params.search.trim())
      qs.append("search", params.search.trim());
    if (params.userId) qs.append("userId", params.userId);
    if (params.eventType) qs.append("eventType", params.eventType);
    if (params.eventStatus) qs.append("eventStatus", params.eventStatus);
    if (params.ipAddress) qs.append("ipAddress", params.ipAddress);
    if (params.startDate) qs.append("startDate", params.startDate);
    if (params.endDate) qs.append("endDate", params.endDate);

    const url = `/dashboard/export-audit-logs?${qs.toString()}`;
    const resp = await axiosInstance.get(url, { onDownloadProgress });
    return resp?.data;
  },

  getLearnerStats: async () => {
    const resp = await axiosInstance.get(`/student/learnerStats`);
    return resp?.data;
  },

  saveLearnerProgrammes: async (formData) => {
    const resp = await axiosInstance.post(
      `/student/saveLearnerProgrammes`,
      formData
    );

    return resp?.data;
  },

  // Employer functions
  getAllEmployers: async (page = 1, search = "") => {
    const resp = await axiosInstance.get(`/employer`, {
      params: { page, search }
    });
    return resp?.data;
  },

  getEmployerById: async (employerId) => {
    const resp = await axiosInstance.get(`/employer/${employerId}`);
    return resp?.data;
  },

  createEmployer: async (employerData) => {
    const resp = await axiosInstance.post(`/employer`, employerData);
    return resp?.data;
  },

  updateEmployer: async (employerData) => {
    const resp = await axiosInstance.put(`/employer/update`, employerData);
    return resp?.data;
  },

  // Programme Window functions
  createProgrammeWindow: async (programmeWindowData) => {
    const resp = await axiosInstance.post(
      `/programme-window`,
      programmeWindowData
    );
    return resp?.data;
  },

  updateProgrammeWindow: async (programmeWindowId, programmeWindowData) => {
    const resp = await axiosInstance.put(
      `/programme-window/${programmeWindowId}`,
      programmeWindowData
    );
    return resp?.data;
  },

  getAllProgrammeWindows: async (
    page = 1,
    limit = 4,
    search = "",
    status = ""
  ) => {
    const resp = await axiosInstance.get(
      `/programme-window?page=${page}&limit=${limit}&search=${encodeURIComponent(
        search
      )}&status=${encodeURIComponent(status)}`
    );
    return resp?.data;
  },

  getOpenProgrammeWindows: async () => {
    const resp = await axiosInstance.get(`/programme-window/open`);
    return resp?.data;
  },

  getProgrammeWindowsByEmployer: async (
    employerId,
    page = 1,
    limit = 4,
    search = "",
    status = ""
  ) => {
    const resp = await axiosInstance.get(
      `/programme-window/employer/${employerId}`,
      {
        params: {
          page,
          limit,
          search,
          status
        }
      }
    );
    return resp?.data;
  },

  getProgrammeWindowById: async (windowId) => {
    const resp = await axiosInstance.get(`/programme-window/${windowId}`);
    return resp?.data;
  },

  submitProgrammeWindow: async (windowId) => {
    const resp = await axiosInstance.put(
      `/programme-window/${windowId}/submit`
    );
    return resp?.data;
  },

  approveProgrammeWindow: async (windowId) => {
    const resp = await axiosInstance.put(
      `/programme-window/${windowId}/approve`
    );
    return resp?.data;
  },

  rejectProgrammeWindow: async (windowId, comment) => {
    const resp = await axiosInstance.put(
      `/programme-window/${windowId}/reject`,
      { comment }
    );
    return resp?.data;
  },

  lockProgrammeWindow: async (windowId) => {
    const resp = await axiosInstance.put(`/programme-window/${windowId}/lock`);
    return resp?.data;
  },

  unlockProgrammeWindow: async (windowId) => {
    const resp = await axiosInstance.put(
      `/programme-window/${windowId}/unlock`
    );
    return resp?.data;
  },

  publishProgrammeWindow: async (windowId) => {
    const resp = await axiosInstance.put(
      `/programme-window/${windowId}/publish`
    );
    return resp?.data;
  },

  // Programme Window Questions
  getWindowQuestions: async (windowId) => {
    const resp = await axiosInstance.get(
      `/programme-window/${windowId}/questions`
    );
    return resp?.data;
  },

  addWindowQuestion: async (windowId, questionData) => {
    const resp = await axiosInstance.post(
      `/programme-window/${windowId}/questions`,
      questionData
    );
    return resp?.data;
  },

  updateWindowQuestion: async (windowId, questionId, questionData) => {
    const resp = await axiosInstance.put(
      `/programme-window/questions/${questionId}`,
      questionData
    );
    return resp?.data;
  },

  deleteWindowQuestion: async (windowId, questionId) => {
    const resp = await axiosInstance.delete(
      `/programme-window/questions/${questionId}`
    );
    return resp?.data;
  },

  // Programme Window Documents
  getWindowDocuments: async (windowId) => {
    const resp = await axiosInstance.get(
      `/programme-window/${windowId}/documents`
    );
    return resp?.data;
  },

  addWindowDocument: async (windowId, documentData) => {
    const resp = await axiosInstance.post(
      `/programme-window/${windowId}/documents`,
      documentData
    );
    return resp?.data;
  },

  updateWindowDocument: async (windowId, documentId, documentData) => {
    const resp = await axiosInstance.put(
      `/programme-window/${windowId}/documents/${documentId}`,
      documentData
    );
    return resp?.data;
  },

  deleteWindowDocument: async (windowId, documentId) => {
    const resp = await axiosInstance.delete(
      `/programme-window/${windowId}/documents/${documentId}`
    );
    return resp?.data;
  },

  // Apply to Programme Window
  applyToProgrammeWindow: async (programmeWindowId, applicationData) => {
    const resp = await axiosInstance.post(
      `/programme-window/${programmeWindowId}/apply`,
      applicationData,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    );
    return resp?.data;
  },

  // Get Applications for Programme Window
  getProgrammeWindowApplications: async (programmeWindowId, search = "") => {
    let url = `/programme-window/${programmeWindowId}/applications`;
    if (search && search.trim()) {
      url += `?search=${encodeURIComponent(search.trim())}`;
    }
    const resp = await axiosInstance.get(url);
    return resp?.data;
  },

  // Export Applications for Programme Window
  exportProgrammeWindowApplications: async (programmeWindowId, search = "") => {
    let url = `/programme-window/${programmeWindowId}/applications/export`;
    if (search && search.trim()) {
      url += `?search=${encodeURIComponent(search.trim())}`;
    }
    const resp = await axiosInstance.get(url);
    return resp?.data;
  },

  // Get Learner Application Details
  getLearnerApplication: async (learnerApplicationId) => {
    const resp = await axiosInstance.get(
      `/programme-window/${learnerApplicationId}/application`
    );
    return resp?.data;
  },

  // Approve Application
  approveApplication: async (applicationId, reviewComments) => {
    const resp = await axiosInstance.put(
      `/programme-window/applications/${applicationId}/approve`,
      { reviewComments }
    );
    return resp?.data;
  },

  // Reject Application
  rejectApplication: async (applicationId, reviewComments) => {
    const resp = await axiosInstance.put(
      `/programme-window/applications/${applicationId}/reject`,
      { reviewComments }
    );
    return resp?.data;
  },

  // Notifications functions
  getApprovalNotifications: async () => {
    const resp = await axiosInstance.get(`/notifications/approvals`);
    return resp?.data;
  },

  approveEmployer: async (employerId, approvalData) => {
    const resp = await axiosInstance.put(
      `/employer/${employerId}/approve`,
      approvalData
    );
    return resp?.data;
  },

  rejectEmployer: async (employerId, comment) => {
    const resp = await axiosInstance.put(`/employer/${employerId}/reject`, {
      comment
    });
    return resp?.data;
  },

  deactivateUser: async (userId) => {
    const resp = await axiosInstance.put(`/auth/${userId}/deactivate`);
    return resp?.data;
  },

  activateUser: async (userId) => {
    const resp = await axiosInstance.put(`/auth/${userId}/activate`);
    return resp?.data;
  },

  // Admins
  addAdmin: async (payload) => {
    const resp = await axiosInstance.post(`/employer/add-admin`, payload);
    return resp?.data;
  },

  getAdmins: async (page = 1, search = "", limit = 10, status = "") => {
    const params = { page, search, limit };
    if (status && status !== "all") {
      params.status = status;
    }
    const resp = await axiosInstance.get(`/employer/admins`, {
      params
    });
    return resp?.data;
  },

  // Dashboard data (admin/employer)
  getDashboardData: async (role, page = 0, limit = 10) => {
    const endpoint =
      role?.toLowerCase() === "employer"
        ? "/dashboard/employer"
        : "/dashboard/admin";
    const params = {};
    if (role?.toLowerCase() === "employer" && page !== undefined) {
      params.page = page;
      params.limit = limit;
    }
    const resp = await axiosInstance.get(endpoint, { params });
    return resp?.data;
  },

  // Reports: high-level stats
  getReportStats: async () => {
    const resp = await axiosInstance.get("/dashboard/report-stats");
    const root = resp?.data?.data ?? resp?.data;
    const data = root?.stats;
    return data ?? null;
  },

  // Reports: analytics datasets
  getAnalytics: async () => {
    const resp = await axiosInstance.get("/dashboard/analytics");
    const root = resp?.data?.data ?? resp?.data;
    const data = root?.analytics;
    return data ?? null;
  },

  // Reports: programmes list (paginated)
  getDashboardProgrammes: async (page = 1) => {
    const resp = await axiosInstance.get("/dashboard/programmes", {
      params: { page }
    });
    const data = resp?.data?.data ?? resp?.data;
    return data ?? null;
  },

  // Reports: programme windows list (paginated)
  getDashboardProgrammeWindows: async (page = 1) => {
    const resp = await axiosInstance.get("/dashboard/programme-windows", {
      params: { page }
    });
    const data = resp?.data?.data ?? resp?.data;
    return data ?? null;
  }
};

// Server-side search endpoint
const searchStudents = async (page = 1, search = "") => {
  let url = `/admin/searchLearners?page=${page}`;
  if (search) {
    url += `&q=${encodeURIComponent(search)}`;
  }
  const resp = await axiosInstance.get(url);
  return resp?.data;
};

// Server-side export endpoint
const exportStudents = async (search = "") => {
  let url = `/admin/exportLearners`;
  if (search) {
    url += `?q=${encodeURIComponent(search)}`;
  }
  const resp = await axiosInstance.get(url, { responseType: "blob" });
  return resp?.data;
};

export { searchStudents, exportStudents };

// Named exports for dashboard helpers for convenience imports
export const getDashboardData = ApiQueries.getDashboardData;
export const getReportStats = ApiQueries.getReportStats;
export const getAnalytics = ApiQueries.getAnalytics;
export const getDashboardProgrammes = ApiQueries.getDashboardProgrammes;
export const getDashboardProgrammeWindows =
  ApiQueries.getDashboardProgrammeWindows;

export default ApiQueries;
