import type { SettingGroup, SettingOption } from "../../types/settings";
import { SETTING_GROUPS } from "../data/setting-groups";

/**
 * Returns the HTML of one radio option.
 * @param groupName - Name shared by all radios of the group.
 * @param option - Value and label of the option.
 */
function getRadioTemplate(groupName: string, option: SettingOption): string {
  return `
    <label class="radio">
      <input class="radio__input" type="radio" name="${groupName}" value="${option.value}" />
      <span class="radio__label">${option.label}</span>
      <span class="radio__marker" aria-hidden="true"></span>
    </label>
  `;
}

/**
 * Returns the HTML of one setting group with its radio options.
 * @param group - Title, name and options of the group.
 */
function getSettingGroupTemplate(group: SettingGroup): string {
  const radios = group.options.map((option) => getRadioTemplate(group.name, option)).join("");
  return `
    <fieldset class="setting-group">
      <legend class="setting-group__title">
        <img class="setting-group__icon" src="/assets/img/icons/${group.icon}.svg" alt="" />
        ${group.title}
      </legend>
      <div class="setting-group__options">${radios}</div>
    </fieldset>
  `;
}

/**
 * Returns the HTML of the settings screen.
 */
export function getSettingsTemplate(): string {
  const groups = SETTING_GROUPS.map((group) => getSettingGroupTemplate(group)).join("");
  return `
    <section class="settings">
      <div class="settings__content">
        <h1 class="settings__headline">Settings</h1>
        <form class="settings__form">${groups}</form>
      </div>
    </section>
  `;
}
