import { nextTick } from 'vue';

const selector = 'form.default fieldset.collapsable, form.default.collapsable fieldset';

function initializeFieldset(fieldset) {
    // Wait until Vue has rendered the fieldset and its surrounding form,
    // including content teleported into a dialog.
    nextTick(() => {
        if (!fieldset.isConnected || !fieldset.matches(selector)) {
            return;
        }

        const button = fieldset.querySelector(':scope > legend > button.fieldset-toggle');
        const expanded = String(!fieldset.classList.contains('collapsed'));

        if (!button || button.getAttribute('aria-expanded') !== expanded) {
            window.STUDIP.ready.trigger('dialog', fieldset);
        }
    });
}

// Legend text belongs in a span: Stud.IP moves it into a generated button,
// while Vue retains the span and can continue updating its contents.
export default {
    mounted: initializeFieldset,
    updated: initializeFieldset,
};
