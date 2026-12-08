import pym from 'pym.js';
export default class PymManager {
    static INSTANCE = null;
    static getInstance(id = 'merkle-iframe') {
        if (!PymManager.INSTANCE) {
            PymManager.INSTANCE = new PymManager({ id });
        }
        return PymManager.INSTANCE;
    }
    constructor({ id }) {
        this.pymSetup(id);
    }

    async pymSetup(id) {
        this.pymChild = new pym.Child({
            id,
            polling: 500,
        });
        while (this.sendingHeight) {
            await new Promise(resolve => setTimeout(resolve, this.pymChild.settings.polling));
            this.pymChild.sendHeight();
        }
    }

    pymSendMessage(message) {
        this.pymChild.sendMessage(
            'pym_event',
            message,
        );
    }

    pymScrollToPosition(position) {
        this.pymChild.scrollParentToChildPos(position);
    }

    pymScrollToId(id) {
        this.pymChild.scrollParentTo(id);
    }

    pymOnIncomingMessage(handler) {
        console.log('hello there');
        this.pymChild.onMessage('pym_event', handler);
    }
}