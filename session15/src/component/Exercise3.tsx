import { useState } from "react";

interface BirthFormData {
  dob: string;
  submitted: string;
}

export default function BirthForm() {
  const [formData, setFormData] = useState<BirthFormData>({
    dob: "",
    submitted: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormData({ ...formData, submitted: formData.dob });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Ngày sinh:{" "}
          <input
            type="date"
            value={formData.dob}
            onChange={(e) =>
              setFormData({ ...formData, dob: e.target.value })
            }
          />
        </label>
        <button type="submit">Submit</button>
      </form>

      {formData.submitted && (
        <p>
          <b>Ngày sinh:</b> {formData.submitted}
        </p>
      )}
    </div>
  );
}
