import * as adminChangePassword from "./api/admin/change-password/route.js";
import * as adminLogin from "./api/admin/login/route.js";
import * as adminLogout from "./api/admin/logout/route.js";
import * as adminSendEmail from "./api/admin/send-email/route.js";
import * as analyticsActiveUsers from "./api/analytics/active-users/route.js";
import * as analyticsClick from "./api/analytics/click/route.js";
import * as analyticsPing from "./api/analytics/ping/route.js";
import * as analyticsPingLeave from "./api/analytics/ping-leave/route.js";
import * as analyticsSearch from "./api/analytics/search/route.js";
import * as analyticsStats from "./api/analytics/stats/route.js";
import * as analyticsVisit from "./api/analytics/visit/route.js";
import * as contact from "./api/contact/route.js";
import * as inquiries from "./api/inquiries/route.js";
import * as inquiriesId from "./api/inquiries/[id]/route.js";
import * as llms from "./api/llms/route.js";
import * as projects from "./api/projects/route.js";
import * as projectsId from "./api/projects/[id]/route.js";
import * as reviews from "./api/reviews/route.js";
import * as reviewsId from "./api/reviews/[id]/route.js";
import * as settingsBypass from "./api/settings/bypass/route.js";
import * as settings from "./api/settings/route.js";
import * as subscribe from "./api/subscribe/route.js";
import * as upload from "./api/upload/route.js";
import * as webhooksResend from "./api/webhooks/resend/route.js";
import * as works from "./api/works/route.js";
import * as worksId from "./api/works/[id]/route.js";

export default {
  "/api/admin/change-password": adminChangePassword,
  "/api/admin/login": adminLogin,
  "/api/admin/logout": adminLogout,
  "/api/admin/send-email": adminSendEmail,
  "/api/analytics/active-users": analyticsActiveUsers,
  "/api/analytics/click": analyticsClick,
  "/api/analytics/ping": analyticsPing,
  "/api/analytics/ping-leave": analyticsPingLeave,
  "/api/analytics/search": analyticsSearch,
  "/api/analytics/stats": analyticsStats,
  "/api/analytics/visit": analyticsVisit,
  "/api/contact": contact,
  "/api/inquiries": inquiries,
  "/api/inquiries/:id": inquiriesId,
  "/api/llms": llms,
  "/api/projects": projects,
  "/api/projects/:id": projectsId,
  "/api/reviews": reviews,
  "/api/reviews/:id": reviewsId,
  "/api/settings/bypass": settingsBypass,
  "/api/settings": settings,
  "/api/subscribe": subscribe,
  "/api/upload": upload,
  "/api/webhooks/resend": webhooksResend,
  "/api/works": works,
  "/api/works/:id": worksId,
};
