import { useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [status, setStatus] = useState('')
  const [toast, setToast] = useState(null)

  async function sendOtp() {
    if (!phone) {
      setStatus('no-otp')
      return
    }

    try {
      await axios.post('https://postmaxillary-quibblingly-casen.ngrok-free.dev/webhook-test/135f2d84-9db9-4529-a2a1-1fa4ba2cfe08', {
        phone: phone,
      })

      setStatus('sent')
      setToast('OTP sent successfully')
      setTimeout(() => setToast(null), 3000)
    } catch (err) {
      console.error(err)
      setToast('Failed to send OTP')
      setTimeout(() => setToast(null), 3000)
    }
  }

  async function verifyOtp() {
    if (!phone || !otp) {
      setStatus('no-otp')
      return
    }

    try {
      const res = await axios.post(
        'https://postmaxillary-quibblingly-casen.ngrok-free.dev/webhook-test/dfdad49e-18a9-476e-aeaa-24a0572911d4',
        {
          phone: phone,
          otp: otp,
        }
      )

      if (res.data.success) {
        setStatus('valid')
      } else {
        setStatus('invalid')
      }
    } catch (err) {
      console.error(err)
      setStatus('invalid')
    }
  }

  return (
    <div className="app-root">
      <div className="phone-frame">
        <div className="panel">
          <h2 className="title">otp validator</h2>

          <div className="row">
            <input
              className="input phone-input"
              placeholder="enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <button
              className="btn send"
              onClick={sendOtp}
              aria-label="send"
            >
              <svg
                className="icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 21L23 12L2 3V10L17 12L2 14V21Z"
                  fill="currentColor"
                />
              </svg>
              <span className="btn-text">send</span>
            </button>
          </div>

          <input
            className="input otp-input"
            placeholder="enter otp"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <button
            className="btn verify"
            onClick={verifyOtp}
            aria-label="verify"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 6L9 17L4 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>verify otp</span>
          </button>

          <div className={`result ${status}`}>
            {status === 'sent' && 'otp sent'}
            {status === 'valid' && 'otp is valid'}
            {status === 'invalid' && 'otp is invalid'}
            {status === 'no-otp' && 'no otp was sent'}
          </div>
        </div>

        {toast && (
          <div className="toast">
            <div className="toast-inner">{toast}</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
