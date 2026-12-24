export function Footer() {
  return (
    <>
      <a href={`${Homepage}/LICENCE`} target="_blank">MIT LICENCE</a>
      <span>
        <span>NewsNow © {new Date().getFullYear()} By </span>
        <a href={Author.url} target="_blank">
          {Author.name}
        </a>
      </span>
      <span className="block text-xs opacity-70">内容来自各平台公开热榜，版权归原平台所有；本站仅聚合标题并跳转原文，如有侵权请联系删除。</span>
    </>
  )
}
