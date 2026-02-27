export async function getUser(phone, password) {
  try {
    const res = await window.api.loginUser({
      phone,
      password,
    });

    if (res.success) {
      return res;
    } else {
      console.error(res.message || "Login failed");
    }
    // eslint-disable-next-line no-unused-vars
  } catch (err) {
    return { success: false };
  }
}
