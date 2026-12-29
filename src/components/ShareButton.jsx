import { useRef, useState } from 'react'

export function ShareButton() {
  const dialog = useRef(null)
  const [message, setMessage] = useState('')
  const url = 'https://shalom-lab.github.io/epi/#or-rr'
  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setMessage('链接已复制')
    } catch {
      dialog.current.querySelector('input').select()
      setMessage('请手动复制已选中的链接')
    }
  }
  return (
    <>
      <button className="share-trigger" aria-label="分享" title="分享" onClick={() => dialog.current.showModal()}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/>
          <path d="M7.6 10.6 15.4 6.4M7.6 13.4l7.8 4.2"/>
        </svg>
      </button>
      <dialog ref={dialog} className="share-dialog" aria-label="分享 EpiLab" onClose={() => setMessage('')}>
        <div className="flex items-center justify-between">
          <h2 className="font-bold">分享 EpiLab</h2>
          <button className="notes-close" aria-label="关闭分享" onClick={() => dialog.current.close()}>×</button>
        </div>
        <input aria-label="页面链接" readOnly value={url} onFocus={e => e.target.select()} />
        <div className="flex items-center justify-between">
          <a href={'mailto:?subject=EpiLab&body=' + encodeURIComponent(url)}>通过邮件分享</a>
          <button className="btn btn-primary" onClick={copy}>复制链接</button>
        </div>
        <div role="status">{message}</div>
      </dialog>
    </>
  )
}
