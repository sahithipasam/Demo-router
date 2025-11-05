import { useState } from 'react'

export default function Feedback() {
  const [feedbackList, setFeedbackList] = useState([])
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    department: '',
    message: '',
    satisfied: '',
    recommend: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { id, name, department, message, satisfied, recommend } = formData
    if (id && name && department && message && satisfied && recommend) {
      setFeedbackList([...feedbackList, formData])
      setFormData({
        id: '',
        name: '',
        department: '',
        message: '',
        satisfied: '',
        recommend: '',
      })
    }
  }

  return (
    <div className="page-content">
      <div className="feedback-container">
        <h2>Feedback Form</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="id"
            placeholder="ID"
            value={formData.id}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Neurology">Neurology</option>
            <option value="Orthopedics">Orthopedics</option>
            <option value="Pediatrics">Pediatrics</option>
          </select>
          <textarea
            name="message"
            placeholder="Your Feedback"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          {/* Yes/No Questions in row */}
          <div className="row-questions">
            <div className="question">
              <label>Are you satisfied with the service?</label>
              <div className="options">
                <label>
                  <input
                    type="radio"
                    name="satisfied"
                    value="Yes"
                    checked={formData.satisfied === 'Yes'}
                    onChange={handleChange}
                    required
                  />{' '}
                  Yes
                </label>
                <label>
                  <input
                    type="radio"
                    name="satisfied"
                    value="No"
                    checked={formData.satisfied === 'No'}
                    onChange={handleChange}
                    required
                  />{' '}
                  No
                </label>
              </div>
            </div>

            <div className="question">
              <label>Would you recommend us to others?</label>
              <div className="options">
                <label>
                  <input
                    type="radio"
                    name="recommend"
                    value="Yes"
                    checked={formData.recommend === 'Yes'}
                    onChange={handleChange}
                    required
                  />{' '}
                  Yes
                </label>
                <label>
                  <input
                    type="radio"
                    name="recommend"
                    value="No"
                    checked={formData.recommend === 'No'}
                    onChange={handleChange}
                    required
                  />{' '}
                  No
                </label>
              </div>
            </div>
          </div>

          <button type="submit">Submit</button>
        </form>

        <h3>Feedback List</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Feedback</th>
              <th>Satisfied?</th>
              <th>Recommend?</th>
            </tr>
          </thead>
          <tbody>
            {feedbackList.map((fb, index) => (
              <tr key={index}>
                <td>{fb.id}</td>
                <td>{fb.name}</td>
                <td>{fb.department}</td>
                <td>{fb.message}</td>
                <td>{fb.satisfied}</td>
                <td>{fb.recommend}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
