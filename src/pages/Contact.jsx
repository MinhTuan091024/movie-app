import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // Validate
  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Vui lòng nhập họ tên";
    }

    if (!form.email.trim()) {
      newErrors.email = "Vui lòng nhập email";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Email không hợp lệ";
    }

    if (!form.message.trim()) {
      newErrors.message = "Vui lòng nhập nội dung";
    }

    return newErrors;
  };

  // Handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSuccess(false);
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSuccess(true);

    // Reset form
    setForm({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h2 className="text-4xl font-bold mb-6 text-red-600">
        Liên hệ với chúng tôi
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col space-y-4">

        {/* Name */}
        <div>
          <input
            type="text"
            name="name"
            placeholder="Họ và tên"
            value={form.name}
            onChange={handleChange}
            className="p-3 rounded border w-full"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <input
            type="text"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="p-3 rounded border w-full"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Message */}
        <div>
          <textarea
            name="message"
            rows="4"
            placeholder="Nội dung..."
            value={form.message}
            onChange={handleChange}
            className="p-3 rounded border w-full"
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-red-600 text-white py-3 rounded hover:bg-red-700 transition"
        >
          Gửi
        </button>

        {success && (
          <p className="text-green-500 font-semibold mt-2">
            Gửi tin nhắn thành công!
          </p>
        )}

      </form>
    </div>
  );
}

export default Contact;