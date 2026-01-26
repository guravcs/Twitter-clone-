  const tweetBtn = document.getElementById('tweet-btn');
  const modal = document.getElementById('modal');
  const cancelBtn = document.getElementById('cancel-btn');
  const sendBtn = document.getElementById('send-btn');
  const tweetInput = document.getElementById('tweet-input');
  const feed = document.getElementById('feed');

  // Toggle dark mode

  //
  // Open modal
  tweetBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  });

  // Close modal
  cancelBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    tweetInput.value = '';
  });

  // Post tweet
  sendBtn.addEventListener('click', () => {
    const content = tweetInput.value.trim();
    if (!content) return;

    const post = createTweet('You', new Date(), content);
    feed.prepend(post);
    tweetInput.value = '';
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  });

  // Create tweet post
  function createTweet(user, date, text) {
    const div = document.createElement('div');
    div.className = 'p-4 bg-gray-900 text-white rounded-lg border border-gray-700';
    div.innerHTML = `
      <p class="font-semibold">${user}</p>
      <p class="text-gray-400 text-sm">${date.toLocaleString()}</p>
      <p class="mt-2">${text}</p>
    `;
    return div;
  }

  // Simulated feed updates
  const sampleTweets = [
    'Welcome to the clone!',
    'Here’s another fake tweet.',
    'Tailwind makes this fun!',
    'New day, new post.',
    '🚀 Launching in 3...2...1...',
  ];

  setInterval(() => {
    const tweet = sampleTweets[Math.floor(Math.random() * sampleTweets.length)];
    const post = createTweet('BotUser', new Date(), tweet);
    feed.prepend(post);
  }, 10000); // every 10 sec

