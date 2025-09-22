const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox",
  client_id: "AR5Pukr5uEXKePuY6ejFQpPIaLfU0zQtcqfgz0if86L5Wz0-kknR26jAu8xrkCAIPDZzhodyiUKBOckB",
  client_secret: "EGgftp2E9E3ylpv_YDBl0MKhb2llUVt6B3qz8tKBS8qeODoKA49W7mdyRrx-WolUyhFrNfudUll1s3CV",
});

module.exports = paypal;