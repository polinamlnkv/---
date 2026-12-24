// ===== ДЗ, часть 1. Мельникова Полина, ИУ5-54Б =====
// 2.8 -> sumUniqueRatings | 1.8 -> getAverageRating | 1.3 -> sumOfSquaresRatings | 3.4 -> sortRequestDescription
// Тема: QueueUp (заявки на игру).

// Объекты «заявка» (объект + строки + массивы)
export const requests = [
  { requestId: 1, gameTitle: 'Counter-Strike 2', emoji: '🔫', colors: ['#f59e0b', '#7c2d12'],
    description: 'ищем игроков на ранкед вечером', targetRating: 6000,
    players: [
      { playerNickname: 'Shadow', rating: 1500 }, { playerNickname: 'Neo', rating: 1800 },
      { playerNickname: 'Vega', rating: 1500 }, { playerNickname: 'Kira', rating: 2100 },
      { playerNickname: 'Tor', rating: 1200 }, { playerNickname: 'Lex', rating: 1700 } ] },
  { requestId: 2, gameTitle: 'Dota 2', emoji: '🛡️', colors: ['#ef4444', '#450a0a'],
    description: 'нужен саппорт для турнира', targetRating: 6000,
    players: [
      { playerNickname: 'Mira', rating: 3000 }, { playerNickname: 'Zed', rating: 2800 },
      { playerNickname: 'Ash', rating: 3000 }, { playerNickname: 'Bro', rating: 2500 } ] },
  { requestId: 3, gameTitle: 'Valorant', emoji: '🎯', colors: ['#ec4899', '#500724'],
    description: 'играем в пати на выходных', targetRating: 5000,
    players: [
      { playerNickname: 'Fox', rating: 1400 }, { playerNickname: 'Ray', rating: 1900 },
      { playerNickname: 'Jett', rating: 1400 }, { playerNickname: 'Sky', rating: 2300 },
      { playerNickname: 'Nova', rating: 1100 } ] },
  { requestId: 4, gameTitle: 'Minecraft', emoji: '⛏️', colors: ['#22c55e', '#052e16'],
    description: 'строим город на сервере', targetRating: 1500,
    players: [
      { playerNickname: 'Steve', rating: 500 }, { playerNickname: 'Alex', rating: 700 },
      { playerNickname: 'Creeper', rating: 500 }, { playerNickname: 'Pixel', rating: 900 } ] },
  { requestId: 5, gameTitle: 'Rocket League', emoji: '🚗', colors: ['#3b82f6', '#172554'],
    description: 'ищем третьего в команду', targetRating: 3500,
    players: [
      { playerNickname: 'Boost', rating: 1200 }, { playerNickname: 'Turbo', rating: 1600 },
      { playerNickname: 'Drift', rating: 1200 }, { playerNickname: 'Nitro', rating: 1000 } ] },
];

// Массив рейтингов из заявки (коллекция: массив)
export function getPlayerRatings(request) {
  return request.players.map((player) => player.rating);
}

// 2.8: сумма уникальных (неповторяющихся) рейтингов
export function sumUniqueRatings(playerRatings) {
  const ratingCounts = new Map();
  for (const rating of playerRatings) {
    ratingCounts.set(rating, (ratingCounts.get(rating) || 0) + 1);
  }
  let uniqueSum = 0;
  for (const [rating, count] of ratingCounts) {
    if (count === 1) uniqueSum += rating;
  }
  return uniqueSum;
}

// 1.8: среднее арифметическое
export function getAverageRating(playerRatings) {
  if (playerRatings.length === 0) return 0;
  return playerRatings.reduce((sum, rating) => sum + rating, 0) / playerRatings.length;
}

// 1.3: сумма квадратов
export function sumOfSquaresRatings(playerRatings) {
  let sum = 0;
  for (const rating of playerRatings) sum += rating * rating;
  return sum;
}

// 3.4: буквы в словах по алфавиту, слова по алфавиту, первая буква заглавная
export function sortRequestDescription(requestDescription) {
  const compare = (a, b) => a.localeCompare(b, 'ru');
  return requestDescription
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 0)
    .map((word) => [...word].sort(compare).join(''))
    .sort(compare)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
}

// Цикл с постусловием (do...while), не по счётчику:
// берём игроков из очереди, пока сумма рейтингов < цели, лобби < maxPlayers и очередь не пуста
export function buildLobby(players, targetRatingSum, maxPlayers = 5) {
  const queue = [...players];
  const lobby = new Set(); // коллекция: Set ников
  let ratingSum = 0;
  if (queue.length === 0) return { lobby: [], ratingSum };
  do {
    const player = queue.shift();
    if (lobby.has(player.playerNickname)) continue;
    lobby.add(player.playerNickname);
    ratingSum += player.rating;
  } while (ratingSum < targetRatingSum && lobby.size < maxPlayers && queue.length > 0);
  return { lobby: [...lobby], ratingSum };
}

// Всё вместе для страницы «Подробнее»
export function getRequestStats(request) {
  const playerRatings = getPlayerRatings(request);
  const { lobby, ratingSum } = buildLobby(request.players, request.targetRating);
  return {
    playerRatings,
    uniqueRatingsSum: sumUniqueRatings(playerRatings),
    averageRating: getAverageRating(playerRatings),
    squaresSum: sumOfSquaresRatings(playerRatings),
    sortedDescription: sortRequestDescription(request.description),
    lobby,
    lobbyRatingSum: ratingSum,
  };
}
