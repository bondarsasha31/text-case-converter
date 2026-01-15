import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    const commands = [
        { name: 'textCaseConverter.upperCase', transform: (s: string) => s.toUpperCase() },
        { name: 'textCaseConverter.lowerCase', transform: (s: string) => s.toLowerCase() },
        { name: 'textCaseConverter.titleCase', transform: toTitleCase },
        { name: 'textCaseConverter.sentenceCase', transform: toSentenceCase },
        { name: 'textCaseConverter.swapCase', transform: swapCase }
    ];

    for (const cmd of commands) {
        const disposable = vscode.commands.registerCommand(cmd.name, () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) return;

            const selection = editor.selection;
            const text = editor.document.getText(selection);

            if (text.length === 0) {
                vscode.window.showInformationMessage('Select some text first.');
                return;
            }

            const newText = cmd.transform(text);
            editor.edit(editBuilder => {
                editBuilder.replace(selection, newText);
            });
        });
        context.subscriptions.push(disposable);
    }
}

function toTitleCase(str: string): string {
    return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase());
}

function toSentenceCase(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function swapCase(str: string): string {
    return str
        .split('')
        .map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())
        .join('');
}

export function deactivate() {}