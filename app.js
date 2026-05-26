/**
 * UniShow - Shared interactions (vanilla JS)
 */
(function () {
  'use strict';

  const PRIMARY = '#1677ff';

  /* ---- Pill / tab toggles ---- */
  document.querySelectorAll('[data-toggle-group]').forEach((group) => {
    const name = group.dataset.toggleGroup;
    const items = group.querySelectorAll('[data-toggle-item]');
    items.forEach((item) => {
      item.addEventListener('click', () => {
        items.forEach((el) => {
          el.classList.remove('toggle-active', 'bg-primary', 'text-white');
          el.classList.add('border-gray-200', 'text-gray-600');
          el.setAttribute('aria-pressed', 'false');
        });
        item.classList.add('toggle-active', 'bg-primary', 'text-white');
        item.classList.remove('border-gray-200', 'text-gray-600');
        item.setAttribute('aria-pressed', 'true');
        group.dispatchEvent(
          new CustomEvent('togglechange', { detail: { value: item.dataset.toggleItem, name } })
        );
      });
    });
  });

  /* ---- Category filters (index) ---- */
  document.querySelectorAll('.category-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.category-pill').forEach((p) => {
        p.classList.remove('bg-primary', 'text-white', 'border-primary');
        p.classList.add('bg-white', 'text-gray-700', 'border-gray-200');
      });
      pill.classList.add('bg-primary', 'text-white', 'border-primary');
      pill.classList.remove('bg-white', 'text-gray-700', 'border-gray-200');
    });
  });

  /* ---- Seat map ---- */
  const seatMap = document.getElementById('seat-map');
  if (seatMap) {
    const selectedSeats = new Set();
    const maxSeats = 4;
    seatMap.querySelectorAll('.seat').forEach((seat) => {
      if (seat.classList.contains('seat-sold')) return;
      seat.addEventListener('click', () => {
        const id = seat.dataset.seat;
        if (seat.classList.contains('seat-selected')) {
          seat.classList.remove('seat-selected');
          seat.classList.add('seat-available');
          selectedSeats.delete(id);
        } else if (selectedSeats.size < maxSeats) {
          seat.classList.remove('seat-available');
          seat.classList.add('seat-selected');
          selectedSeats.add(id);
        }
        updateSeatSummary(selectedSeats);
      });
    });
  }

  function updateSeatSummary(selectedSeats) {
    const el = document.getElementById('selected-seats-text');
    if (!el) return;
    if (selectedSeats.size === 0) {
      el.textContent = '请选择座位';
      return;
    }
    el.textContent = `已选 ${selectedSeats.size} 个座位`;
  }

  /* ---- Payment method ---- */
  document.querySelectorAll('.payment-option').forEach((opt) => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach((o) => {
        o.classList.remove('border-primary', 'ring-1', 'ring-primary');
        o.classList.add('border-gray-200');
        const radio = o.querySelector('.payment-radio');
        if (radio) radio.classList.remove('border-primary', 'bg-primary');
        if (radio) radio.innerHTML = '';
      });
      opt.classList.add('border-primary', 'ring-1', 'ring-primary');
      opt.classList.remove('border-gray-200');
      const radio = opt.querySelector('.payment-radio');
      if (radio) {
        radio.classList.add('border-primary', 'bg-primary');
        radio.innerHTML =
          '<span class="block w-2 h-2 rounded-full bg-white mx-auto mt-0.5"></span>';
      }
    });
  });

  /* ---- Pay button ---- */
  const payBtn = document.getElementById('pay-now-btn');
  if (payBtn) {
    payBtn.addEventListener('click', () => {
      const step2 = document.querySelector('[data-step="2"]');
      const step3 = document.querySelector('[data-step="3"]');
      if (step2) {
        step2.classList.add('step-done');
        step2.querySelector('.step-circle')?.classList.replace('bg-gray-200', 'bg-primary');
        step2.querySelector('.step-circle')?.classList.replace('text-gray-500', 'text-white');
      }
      if (step3) {
        step3.classList.add('step-active');
        step3.querySelector('.step-circle')?.classList.replace('bg-gray-200', 'bg-primary');
        step3.querySelector('.step-circle')?.classList.replace('text-gray-500', 'text-white');
        step3.querySelector('.step-label')?.classList.add('text-primary');
      }
      payBtn.textContent = '支付成功！';
      payBtn.classList.replace('bg-primary', 'bg-green-500');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    });
  }

  /* ---- Player tabs ---- */
  document.querySelectorAll('.player-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.player-tab').forEach((t) => {
        t.classList.remove('text-primary', 'border-primary');
        t.classList.add('text-gray-500', 'border-transparent');
      });
      tab.classList.add('text-primary', 'border-primary');
      tab.classList.remove('text-gray-500', 'border-transparent');
      document.querySelectorAll('.player-panel').forEach((p) => p.classList.add('hidden'));
      document.getElementById('panel-' + target)?.classList.remove('hidden');
    });
  });

  /* ---- Resume toast ---- */
  const resumeToast = document.getElementById('resume-toast');
  const closeToast = document.getElementById('close-toast');
  const jumpBtn = document.getElementById('jump-resume');
  if (closeToast && resumeToast) {
    closeToast.addEventListener('click', () => resumeToast.classList.add('hidden'));
  }
  if (jumpBtn) {
    jumpBtn.addEventListener('click', () => {
      const overlay = document.getElementById('play-overlay');
      if (overlay) overlay.classList.add('hidden');
      resumeToast?.classList.add('hidden');
    });
  }

  /* ---- Play overlay ---- */
  const playOverlay = document.getElementById('play-overlay');
  const playBtn = document.getElementById('main-play-btn');
  if (playBtn && playOverlay) {
    playBtn.addEventListener('click', () => playOverlay.classList.add('hidden'));
  }

  /* ---- Comments ---- */
  const commentInput = document.getElementById('comment-input');
  const commentList = document.getElementById('comment-list');
  const sendComment = document.getElementById('send-comment');
  function postComment() {
    const text = commentInput?.value.trim();
    if (!text || !commentList) return;
    const div = document.createElement('div');
    div.className = 'py-4 border-b border-gray-100';
    div.innerHTML = `
      <div class="flex gap-3">
        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop" class="w-9 h-9 rounded-full object-cover" alt="">
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-2">
            <span class="font-medium text-sm text-gray-900">我 <span class="text-gray-400 font-normal">(刚刚)</span></span>
            <span class="text-xs text-gray-400 border border-gray-200 rounded px-1.5 py-0.5 shrink-0">00:42:15</span>
          </div>
          <p class="text-sm text-gray-700 mt-1">${escapeHtml(text)}</p>
          <span class="text-xs text-gray-400 mt-1 inline-block">刚刚</span>
        </div>
      </div>`;
    commentList.prepend(div);
    commentInput.value = '';
  }
  sendComment?.addEventListener('click', postComment);
  commentInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      postComment();
    }
  });

  function escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  /* ---- Login tabs ---- */
  document.querySelectorAll('.login-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.loginTab;
      document.querySelectorAll('.login-tab').forEach((t) => {
        t.classList.remove('bg-white', 'shadow-sm', 'text-gray-900');
        t.classList.add('text-gray-500');
      });
      tab.classList.add('bg-white', 'shadow-sm', 'text-gray-900');
      tab.classList.remove('text-gray-500');
      const isRegister = mode === 'register';
      document.getElementById('login-form-title').textContent = isRegister ? '创建账号' : '欢迎回来';
      document.getElementById('login-submit-btn').textContent = isRegister ? '立即注册' : '立即登录';
    });
  });

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.location.href = 'index.html';
    });
  }

  /* ---- Collapsible notice ---- */
  const noticeToggle = document.getElementById('notice-toggle');
  const noticeBody = document.getElementById('notice-body');
  if (noticeToggle && noticeBody) {
    noticeToggle.addEventListener('click', () => {
      noticeBody.classList.toggle('hidden');
      noticeToggle.querySelector('.chevron')?.classList.toggle('rotate-180');
    });
  }

  /* ---- Coupon apply ---- */
  const applyCoupon = document.getElementById('apply-coupon');
  if (applyCoupon) {
    applyCoupon.addEventListener('click', () => {
      const input = document.getElementById('coupon-input');
      const discount = document.getElementById('discount-amount');
      if (input?.value.trim().toUpperCase() === 'UNI2024' && discount) {
        discount.textContent = '-¥10.00';
        const total = document.getElementById('total-amount');
        if (total) total.textContent = '¥70.00';
      }
    });
  }

  /* ---- Confirm booking ---- */
  const confirmBooking = document.getElementById('confirm-booking');
  if (confirmBooking) {
    confirmBooking.addEventListener('click', () => {
      window.location.href = 'checkout.html';
    });
  }

  /* ---- Load more movies ---- */
  const loadMore = document.getElementById('load-more');
  if (loadMore) {
    loadMore.addEventListener('click', () => {
      loadMore.textContent = '已加载全部推荐影片';
      loadMore.disabled = true;
      loadMore.classList.add('opacity-50', 'cursor-not-allowed');
    });
  }

  /* ---- Hero carousel dots ---- */
  document.querySelectorAll('.hero-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.hero-dot').forEach((d) => d.classList.remove('bg-white', 'w-8'));
      document.querySelectorAll('.hero-dot').forEach((d) => d.classList.add('bg-white/40', 'w-2'));
      dot.classList.add('bg-white', 'w-8');
      dot.classList.remove('bg-white/40', 'w-2');
    });
  });

  void PRIMARY;
})();
