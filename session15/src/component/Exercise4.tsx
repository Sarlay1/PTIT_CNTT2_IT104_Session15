import { useState } from "react";

interface ProgressFormData {
  progress: number;
  submitted: number | null;
}

export default function ProgressForm() {
  const [formData, setFormData] = useState<ProgressFormData>({
    progress: 0,
    submitted: null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormData({ ...formData, submitted: formData.progress });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Tiến độ hoàn thành: {formData.submitted ?? "%"}
          <br />
          <input
            type="range"
            min="0"
            max="100"
            value={formData.progress}
            onChange={(e) =>
              setFormData({ ...formData, progress: Number(e.target.value) })
            }
          />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>

      {formData.submitted !== null && (
        <p>
          <b>Tiến độ hoàn thành:</b> {formData.submitted} %
        </p>
      )}
    </div>
  );
}
