<div>
    <div id="ccb-custom-wrapper">
        <div class="ccb-custom-container">
            <div class="ccb-custom-inner-wrap">
                <div class="ccb-gc ccb-gc-custom-1">
                    <div class="ccb-custom-menu">
                        <div class="ccb-custom-active"><span class="light"></span><span><?php echo __("Label", "cost-calculator-builder-pro");?></span></div>
                        <div><span class="light"></span><span><?php echo __("Field", "cost-calculator-builder-pro");?></span></div>
                        <div><span class="light"></span><span><?php echo __("Container", "cost-calculator-builder-pro");?></span></div>
                    </div>
                </div>
                <div class="ccb-gc ccb-gc-custom-2" v-if="load">
                    <ul class="ccb-custom-ul">
                        <li class="ccb-custom-active">
                            <div class="ccb-custom-text">
                                <table class="custom-table">
                                    <tbody>
                                    <tr>
                                        <td><?php echo __("Font-Size", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" class="ccb-custom-range" v-model="styles.labelStyles.fontSize"/></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Font-Family", "cost-calculator-builder-pro");?></td>
                                        <td>
                                            <select class="ccb-custom-select" v-model="styles.labelStyles.fontFamily">
                                                <option value="inherit">inherit</option>
                                                <option value="Arial">Arial</option>
                                                <option value="Courier New">Courier New</option>
                                                <option value="Georgia">Georgia</option>
                                                <option value="Impact">Impact</option>
                                                <option value="Times New Roman">Times New Roman</option>
                                                <option value="Trebuchet MS">Trebuchet MS</option>
                                                <option value="Verdana">Verdana</option>
                                            </select>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Weight/Style", "cost-calculator-builder-pro");?></td>
                                        <td>
                                            <div class="ccb-custom-checkbox-wrap">
                                            <span class="ccb-custom-check-button">
                                                <input type="checkbox" class="ccb-custom-checkbox" id="fontWeight"
                                                       v-model="styles.labelStyles.fontWeight" value="bold">
                                                <label for="fontWeight">bold</label>
                                            </span>
                                                <span class="ccb-custom-check-button">
                                                <input type="checkbox" class="ccb-custom-checkbox" id="fontStyle"
                                                       v-model="styles.labelStyles.fontStyle" value="italic">
                                                <label for="fontStyle">italic</label>
                                            </span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Text-shadow", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 3px 3px rgba(0, 0, 0, 0.1)"
                                                   class="ccb-custom-input" v-model="styles.labelStyles.textShadow">
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Padding", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 30px 30px 30px 30px"
                                                   class="ccb-custom-input"
                                                   v-model="styles.labelStyles.padding"></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Margin", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 30px 30px 30px 30px"
                                                   class="ccb-custom-input"
                                                   v-model="styles.labelStyles.margin"></td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                        </li>
                        <li>
                            <div class="ccb-custom-text">
                                <table class="custom-table">
                                    <tbody>
                                    <tr>
                                        <td><?php echo __("Width", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 420px" class="ccb-custom-input"
                                                   v-model="styles.fieldStyles.width" ></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Height", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 420px" class="ccb-custom-input"
                                                   v-model="styles.fieldStyles.height" ></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Font-Color", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="#color" class="ccb-custom-input"
                                                   v-model="styles.fieldStyles.color"></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Font-Size", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" class="ccb-custom-range" v-model="styles.fieldStyles.fontSize"/></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Font-Family", "cost-calculator-builder-pro");?></td>
                                        <td>
                                            <select class="ccb-custom-select" v-model="styles.fieldStyles.fontFamily">
                                                <option value="inherit">inherit</option>
                                                <option value="Arial">Arial</option>
                                                <option value="Courier New">Courier New</option>
                                                <option value="Georgia">Georgia</option>
                                                <option value="Impact">Impact</option>
                                                <option value="Times New Roman">Times New Roman</option>
                                                <option value="Trebuchet MS">Trebuchet MS</option>
                                                <option value="Verdana">Verdana</option>
                                            </select>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Weight/Style", "cost-calculator-builder-pro");?></td>
                                        <td>
                                            <div class="ccb-custom-checkbox-wrap">
                                            <span class="ccb-custom-check-button">
                                                <input type="checkbox" class="ccb-custom-checkbox" id="fontWeight"
                                                       v-model="styles.fieldStyles.fontWeight" value="bold">
                                                <label for="fontWeight2">bold</label>
                                            </span>
                                                <span class="ccb-custom-check-button">
                                                <input type="checkbox" class="ccb-custom-checkbox" id="fontStyle"
                                                       v-model="styles.fieldStyles.fontStyle" value="italic">
                                                <label for="fontStyle2">italic</label>
                                            </span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Text-shadow", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 3px 3px rgba(0, 0, 0, 0.1)"
                                                   class="ccb-custom-input" v-model="styles.fieldStyles.textShadow" >
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Padding", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 30px 30px 30px 30px"
                                                   class="ccb-custom-input"
                                                   v-model="styles.fieldStyles.padding" ></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Margin", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 30px 30px 30px 30px"
                                                   class="ccb-custom-input"
                                                   v-model="styles.fieldStyles.margin" ></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Border", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="1px solid #eee"
                                                   class="ccb-custom-input"
                                                   v-model="styles.fieldStyles.border" ></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Border-Radius", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="1px"
                                                   class="ccb-custom-input"
                                                   v-model="styles.fieldStyles.borderRadius"></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Background-Color", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="#color" class="ccb-custom-input"
                                                   v-model="styles.fieldStyles.backgroundColor"></td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                        </li>

                        <li>
                            <div class="ccb-custom-text">
                                <table class="custom-table">
                                    <tbody>
                                    <tr>
                                        <td><?php echo __("Width", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 720px" class="ccb-custom-input"
                                                   v-model="styles.containerStyles.width" ></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Margin", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 30px 30px 30px 30px"
                                                   class="ccb-custom-input" v-model="styles.containerStyles.margin" >
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Padding", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 30px 30px 30px 30px"
                                                   class="ccb-custom-input" v-model="styles.containerStyles.padding">
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Box-shadow", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="example 0 0 9px rgba(0, 0, 0, 0.2)"
                                                   class="ccb-custom-input" v-model="styles.containerStyles.boxShadow">
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Inset Box-Shadow", "cost-calculator-builder-pro");?></td>
                                        <td>
                                            <div class="ccb-custom-checkbox-wrap">
                                            <span class="ccb-custom-check-button">
                                                <input type="checkbox" class="ccb-custom-checkbox" id="shadowInset"
                                                       v-model="styles.containerStyles.inset" value="inset">
                                                <label for="shadowInset">Inset</label>

                                            </span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Border-Radius", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="1px"
                                                   class="ccb-custom-input"
                                                   v-model="styles.containerStyles.borderRadius"></td>
                                    </tr>
                                    <tr>
                                        <td><?php echo __("Background-Color", "cost-calculator-builder-pro");?></td>
                                        <td><input type="text" placeholder="#color" class="ccb-custom-input"
                                                   v-model="styles.containerStyles.backgroundColor"></td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</div>

    <button class="ccb-custom-box" v-on:click.prevent="changeStyles">
        <a href="#" class="ccb-extra-btn ccb-btn-white ccb-btn-animation-1"><?php echo __("Save", "cost-calculator-builder-pro");?></a>
    </button>
