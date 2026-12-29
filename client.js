window.__ModuleLoader__.load({
  id: '@local/dsh-send-key-hint',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = '@local/dsh-send-key-hint';

    const CSS = `
.dsh-send-key-hint {
  display: grid;
  grid-template-columns: max-content;
  align-content: center;
  flex: 0 0 auto;
  order: 1;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
}
.dsh-send-key-hint__row {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 18px;
}
.dsh-send-key-hint__key {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  flex: 0 0 auto;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
}
@container (max-width: 280px) {
  .dsh-send-key-hint {
    display: none;
  }
}
`;

    function SendKeyHint(props) {
      const mobile = props.useMobile();
      const t = props.t;

      if (mobile) return null;

      return h(
        React.Fragment,
        null,
        h('style', { key: 'style' }, CSS),
        h(
          'div',
          {
            key: 'hint',
            className: 'dsh-send-key-hint',
            role: 'note',
            'aria-label': t('aria'),
            'data-dsh-send-key-hint': '',
          },
          h(
            'span',
            { className: 'dsh-send-key-hint__row' },
            h('kbd', { className: 'dsh-send-key-hint__key' }, 'Enter'),
            h('span', null, t('send')),
          ),
          h(
            'span',
            { className: 'dsh-send-key-hint__row' },
            h('kbd', { className: 'dsh-send-key-hint__key' }, 'Shift+Enter'),
            h('span', null, t('newline')),
          ),
        ),
      );
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(NS, {
            zh: {
              send: '发送',
              newline: '换行',
              aria: '按 Enter 发送，按 Shift+Enter 换行',
            },
            en: {
              send: 'Send',
              newline: 'New line',
              aria: 'Press Enter to send, Shift+Enter for a new line',
            },
          }),
          'send-key-hint: locales',
        );

        ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
          name: 'conversation.input.right',
          id: 'send-key-hint',
          order: 0,
          locale: NS,
        }, SendKeyHint));
      },
    };
  },
});
