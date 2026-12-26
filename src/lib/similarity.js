export function editDistance(a, b) {
  const dp = Array.from(
    { length: a.length + 1 },
    () => Array(b.length + 1).fill(0)
  )

  for (let i = 0; i <= a.length; i++) {
    dp[i][0] = i
  }

  for (let j = 0; j <= b.length; j++) {
    dp[0][j] = j
  }

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1

      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      )

      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        dp[i][j] = Math.min(
          dp[i][j],
          dp[i - 2][j - 2] + 1
        )
      }
    }
  }

  return dp[a.length][b.length]
}

export function matchesAllWords(query, target) {
  const queryWords = query.split(/\s+/).filter(Boolean)
  const targetWords = target.split(/\s+/).filter(Boolean)

  if (queryWords.length === 0) {
    return false
  }

  return queryWords.every(word =>
    targetWords.some(candidate => {
      if (candidate.startsWith(word)) {
        return true
      }

      if (word.length <= 2) {
        return false
      }

      const allowedEdits =
        word.length <= 5 ? 1 :
        word.length <= 9 ? 2 : 3

      return editDistance(word, candidate) <= allowedEdits
    })
  )
}